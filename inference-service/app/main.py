import json
import os
import sys
import time
from collections import defaultdict, deque
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Any

import numpy as np
import pandas as pd
import skops.io as sio
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field

ROOT_DIR = Path(__file__).resolve().parents[1]
SRC_DIR = ROOT_DIR / "src"
ARTIFACT_MODEL_PATH = ROOT_DIR / "artifacts" / "model.skops"
ARTIFACT_SCHEMA_PATH = ROOT_DIR / "artifacts" / "input_example.json"

sys.path.insert(0, str(SRC_DIR))

MODEL_NAME = "HousePricePredictor"
MODEL_ALIAS = "champion"
MODEL_VERSION = 3
MODEL_RUN_ID = "57c92a99658e4245937ddddee12e6cda"

TRUSTED_TYPES = [
    "preprocessing.HouseDataImputer",
    "numpy.dtype",
    "sklearn.tree._tree.Tree",
    "sklearn.ensemble._hist_gradient_boosting.predictor.TreePredictor",
]

MAX_BODY_BYTES = 32_768
RATE_LIMIT_PER_MINUTE = int(os.getenv("RATE_LIMIT_PER_MINUTE", "60"))


def _get_allowed_origins() -> list[str]:
    raw = os.getenv(
        "ALLOWED_ORIGINS",
        "http://localhost:3000,http://127.0.0.1:3000",
    )
    return [origin.strip() for origin in raw.split(",") if origin.strip()]


class PredictionRequest(BaseModel):
    features: dict[str, Any] = Field(
        ...,
        description="Complete 79-feature House Prices property payload.",
    )


class RateLimiter:
    def __init__(self, limit_per_minute: int) -> None:
        self.limit = max(1, limit_per_minute)
        self.buckets: dict[str, deque[float]] = defaultdict(deque)

    def allow(self, client_key: str) -> bool:
        now = time.monotonic()
        cutoff = now - 60.0
        bucket = self.buckets[client_key]
        while bucket and bucket[0] < cutoff:
            bucket.popleft()
        if len(bucket) >= self.limit:
            return False
        bucket.append(now)
        return True


rate_limiter = RateLimiter(RATE_LIMIT_PER_MINUTE)


NUMERIC_FEATURES = {
    "MSSubClass", "LotFrontage", "LotArea", "OverallQual", "OverallCond",
    "YearBuilt", "YearRemodAdd", "MasVnrArea", "BsmtFinSF1", "BsmtFinSF2",
    "BsmtUnfSF", "TotalBsmtSF", "1stFlrSF", "2ndFlrSF", "LowQualFinSF",
    "GrLivArea", "BsmtFullBath", "BsmtHalfBath", "FullBath", "HalfBath",
    "BedroomAbvGr", "KitchenAbvGr", "TotRmsAbvGrd", "Fireplaces",
    "GarageYrBlt", "GarageCars", "GarageArea", "WoodDeckSF", "OpenPorchSF",
    "EnclosedPorch", "3SsnPorch", "ScreenPorch", "PoolArea", "MiscVal",
    "MoSold", "YrSold",
}


def _prepare_dataframe(features: dict[str, Any], feature_names: list[str]) -> pd.DataFrame:
    df = pd.DataFrame([features], columns=feature_names)
    for col in feature_names:
        if col in NUMERIC_FEATURES:
            df[col] = pd.to_numeric(df[col], errors="coerce").astype("float64")
        else:
            df[col] = df[col].astype("object")
    return df


@asynccontextmanager
async def lifespan(app: FastAPI):
    if not ARTIFACT_MODEL_PATH.exists():
        raise RuntimeError(f"Missing model artifact: {ARTIFACT_MODEL_PATH}")
    if not ARTIFACT_SCHEMA_PATH.exists():
        raise RuntimeError(f"Missing schema artifact: {ARTIFACT_SCHEMA_PATH}")

    with ARTIFACT_SCHEMA_PATH.open("r", encoding="utf-8") as fh:
        example_payload = json.load(fh)

    feature_names = example_payload["columns"]
    model = sio.load(ARTIFACT_MODEL_PATH, trusted=TRUSTED_TYPES)

    # Warmup verification using first artifact sample
    warmup_features = dict(zip(feature_names, example_payload["data"][0]))
    warmup_df = _prepare_dataframe(warmup_features, feature_names)
    _ = float(np.asarray(model.predict(warmup_df)).reshape(-1)[0])

    app.state.model = model
    app.state.model_name = MODEL_NAME
    app.state.model_alias = MODEL_ALIAS
    app.state.model_version = MODEL_VERSION
    app.state.model_run_id = MODEL_RUN_ID
    app.state.feature_names = feature_names

    yield


app = FastAPI(
    title="14K House Price Inference Service",
    description="Minimal public inference endpoint for HousePricePredictor v3.",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=_get_allowed_origins(),
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


@app.middleware("http")
async def guard_requests(request: Request, call_next):
    content_length = request.headers.get("content-length")
    if content_length is not None:
        try:
            if int(content_length) > MAX_BODY_BYTES:
                return JSONResponse(status_code=413, content={"detail": "Request payload exceeds maximum allowed size."})
        except ValueError:
            return JSONResponse(status_code=400, content={"detail": "Invalid Content-Length header."})

    if request.url.path == "/predict" and request.method == "POST":
        client_ip = request.client.host if request.client else "unknown"
        if not rate_limiter.allow(client_ip):
            return JSONResponse(status_code=429, content={"detail": "Rate limit exceeded. Please wait before retrying."})

    return await call_next(request)


@app.get("/")
async def root():
    return {
        "service": "14K House Price Inference Service",
        "model_name": MODEL_NAME,
        "model_version": MODEL_VERSION,
        "endpoints": ["/health", "/model-info", "/predict"],
    }


@app.get("/health")
async def health():
    model = getattr(app.state, "model", None)
    return {
        "status": "healthy" if model is not None else "unhealthy",
        "model_loaded": model is not None,
        "model_name": getattr(app.state, "model_name", None),
        "model_version": getattr(app.state, "model_version", None),
        "model_run_id": getattr(app.state, "model_run_id", None),
    }


@app.get("/model-info")
def model_info():
    return {
        "model_name": MODEL_NAME,
        "model_alias": MODEL_ALIAS,
        "model_version": app.state.model_version,
        "run_id": app.state.model_run_id,
        "feature_count": len(app.state.feature_names),
    }


@app.post("/predict")
def predict(payload: PredictionRequest):
    features = payload.features
    expected_features = set(app.state.feature_names)
    provided_features = set(features.keys())

    missing_features = sorted(expected_features - provided_features)
    unexpected_features = sorted(provided_features - expected_features)

    if missing_features or unexpected_features:
        raise HTTPException(
            status_code=422,
            detail={
                "message": "Input features do not match the 79-feature model contract.",
                "missing_features": missing_features,
                "unexpected_features": unexpected_features,
            },
        )

    for key, value in features.items():
        if value is None:
            continue
        if key in NUMERIC_FEATURES:
            if isinstance(value, bool) or not isinstance(value, (float, int)) or not np.isfinite(value):
                raise HTTPException(status_code=422, detail=f"{key} must be a finite number or null.")
        elif not isinstance(value, str):
            raise HTTPException(status_code=422, detail=f"{key} must be a string or null.")

    input_data = _prepare_dataframe(features, app.state.feature_names)

    try:
        prediction = app.state.model.predict(input_data)
        predicted_price = float(np.asarray(prediction).reshape(-1)[0])
        if not np.isfinite(predicted_price) or predicted_price <= 0:
            raise ValueError("Non-finite or non-positive prediction output.")
    except Exception as exc:
        raise HTTPException(
            status_code=400,
            detail="Prediction failed for the provided property scenario.",
        ) from exc

    return {
        "predicted_sale_price": round(predicted_price, 2),
        "currency": "USD",
        "model_name": MODEL_NAME,
        "model_version": app.state.model_version,
    }
