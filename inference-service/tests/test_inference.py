import json
from pathlib import Path

from fastapi.testclient import TestClient

from app.main import app

ROOT_DIR = Path(__file__).resolve().parents[1]
SCHEMA_PATH = ROOT_DIR / "artifacts" / "input_example.json"


def _row_to_features(columns, row):
    values = [None if isinstance(v, float) and str(v) == "nan" else v for v in row]
    return dict(zip(columns, values))


def test_health_and_model_info():
    with TestClient(app) as client:
        health_res = client.get("/health")
        assert health_res.status_code == 200
        health_body = health_res.json()
        assert health_body["status"] == "healthy"
        assert health_body["model_loaded"] is True
        assert health_body["model_name"] == "HousePricePredictor"
        assert health_body["model_version"] == 3

        info_res = client.get("/model-info")
        assert info_res.status_code == 200
        info_body = info_res.json()
        assert info_body["model_alias"] == "champion"
        assert info_body["feature_count"] == 79


def test_all_artifact_examples_and_invalid_contract_rejection():
    with SCHEMA_PATH.open("r", encoding="utf-8") as fh:
        example = json.load(fh)

    columns = example["columns"]

    with TestClient(app) as client:
        for row in example["data"]:
            features = _row_to_features(columns, row)
            ok_res = client.post("/predict", json={"features": features})
            assert ok_res.status_code == 200
            body = ok_res.json()
            assert body["currency"] == "USD"
            assert body["model_version"] == 3
            assert body["predicted_sale_price"] > 30000

        bad_res = client.post("/predict", json={"features": {"OverallQual": 7}})
        assert bad_res.status_code == 422
        assert "missing_features" in bad_res.json()["detail"]

def test_reject_non_numeric_field_and_oversized_request():
    example = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))
    features = _row_to_features(example["columns"], example["data"][0])
    features["OverallQual"] = "not a number"
    with TestClient(app) as client:
        invalid = client.post("/predict", json={"features": features})
        assert invalid.status_code == 422
        too_large = client.post("/predict", content="x" * 33000)
        assert too_large.status_code == 413
