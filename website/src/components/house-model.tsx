"use client";
import { useEffect, useRef, useState } from "react";
import { RotateCcw, Box } from "lucide-react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { useTheme } from "./theme-provider";

type Props = {
  area: number;
  quality: number;
  garages: number;
  stories: number;
  lot: number;
};

function buildHouse(
  { area, quality, garages, stories, lot }: Props,
  dark: boolean,
) {
  const root = new THREE.Group();
  const materials = new Map<string, THREE.MeshStandardMaterial>();
  const mat = (color: string) => {
    if (!materials.has(color))
      materials.set(
        color,
        new THREE.MeshStandardMaterial({ color, roughness: 0.85 }),
      );
    return materials.get(color)!;
  };
  function block(
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    color: string,
    rotation = 0,
  ) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color));
    m.position.set(x, y, z);
    m.rotation.z = rotation;
    m.castShadow = true;
    m.receiveShadow = true;
    root.add(m);
    return m;
  }
  const scale = Math.sqrt(Math.max(500, area) / 1700);
  const width = Math.min(5.8, (3.5 * scale) / Math.sqrt(stories / 2));
  const depth = Math.min(4.6, (2.7 * scale) / Math.sqrt(stories / 2));
  const height = stories === 2 ? 3.0 : 1.6;
  const garageWidth = garages * 1.1;
  const baseW =
    Math.max(7.5, width + garageWidth + 2.4) *
    Math.min(1.35, Math.max(1, Math.sqrt(lot / 8500)));
  const baseD = Math.max(6.3, depth + 3.4);
  const centerX = -garageWidth / 2;
  const plaster =
    quality >= 8 ? "#e6d6ba" : quality >= 5 ? "#d6c2a2" : "#b7aa94";
  const trim = "#f6ead9",
    roof = "#57413c",
    glass = "#526a71";
  block(baseW, 0.22, baseD, 0, -0.2, 0.4, dark ? "#4b5141" : "#b8b89a");
  block(width + 0.18, 0.23, depth + 0.18, centerX, 0.02, 0, "#afa295");
  block(width, height, depth, centerX, height / 2 + 0.1, 0, plaster);
  function gable(w: number, d: number, x: number, base: number, z: number) {
    const pitch = 0.29 * w,
      angle = Math.atan2(pitch, w / 2);
    const length = Math.sqrt((w / 2) ** 2 + pitch ** 2) + 0.22;
    const shape = new THREE.Shape();
    shape.moveTo(-w / 2, 0);
    shape.lineTo(0, pitch);
    shape.lineTo(w / 2, 0);
    shape.closePath();
    const g = new THREE.Mesh(
      new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false }),
      mat(plaster),
    );
    g.position.set(x, base, z - d / 2);
    g.castShadow = true;
    root.add(g);
    block(length, 0.14, d + 0.35, x - w / 4, base + pitch / 2, z, roof, angle);
    block(length, 0.14, d + 0.35, x + w / 4, base + pitch / 2, z, roof, -angle);
  }
  gable(width, depth, centerX, height + 0.1, 0);
  const front = depth / 2 + 0.035;
  function windowAt(
    x: number,
    y: number,
    z: number,
    w = 0.6,
    h = 0.7,
    side = false,
  ) {
    const frame = block(w + 0.12, h + 0.12, 0.12, x, y, z, trim);
    const pane = block(w, h, 0.13, x, y, z + 0.02, glass);
    const bar = block(0.045, h, 0.15, x, y, z + 0.035, trim);
    if (side) for (const m of [frame, pane, bar]) m.rotation.y = Math.PI / 2;
  }
  block(0.7, 1.04, 0.1, centerX, 0.66, front, "#6b393c");
  block(0.08, 0.08, 0.14, centerX + 0.23, 0.62, front + 0.03, "#b99a64");
  const off = width * 0.29;
  windowAt(centerX - off, 0.88, front);
  windowAt(centerX + off, 0.88, front);
  if (stories === 2) {
    windowAt(centerX - off, 2.35, front);
    windowAt(centerX + off, 2.35, front);
  }
  block(width * 0.34, 0.14, 0.65, centerX, 0.04, depth / 2 + 0.34, "#b4a79a");
  block(0.8, 0.08, 1.4, centerX, -0.04, depth / 2 + 1.0, "#bbb4a5");
  if (garages > 0) {
    const gx = centerX + width / 2 + garageWidth / 2;
    block(garageWidth, 1.27, depth * 0.78, gx, 0.74, 0.1, plaster);
    gable(garageWidth, depth * 0.78, gx, 1.4, 0.1);
    for (let i = 0; i < garages; i++) {
      const x = gx - garageWidth / 2 + 0.55 + i * 1.1;
      block(0.96, 0.93, 0.1, x, 0.59, depth * 0.39 + 0.15, "#8f8174");
      for (let j = 1; j < 4; j++)
        block(
          0.94,
          0.025,
          0.12,
          x,
          0.22 + j * 0.2,
          depth * 0.39 + 0.2,
          "#b5a696",
        );
    }
    block(
      garageWidth + 0.15,
      0.06,
      baseD / 2 + 0.6,
      gx,
      -0.05,
      baseD * 0.23 + 0.4,
      "#b9b1a1",
    );
  }
  const tx = -baseW / 2 + 0.55,
    tz = -depth / 2 + 0.1;
  block(0.14, 1.1, 0.14, tx, 0.48, tz, "#786656");
  const tree = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.64, 1),
    mat("#71805b"),
  );
  tree.position.set(tx, 1.25, tz);
  tree.castShadow = true;
  root.add(tree);
  return root;
}
export default function HouseModel(props: Props) {
  const host = useRef<HTMLDivElement>(null),
    reset = useRef<() => void>(() => {});
  const sceneRef = useRef<THREE.Scene | null>(null);
  const modelRef = useRef<THREE.Group | null>(null);
  const drawRef = useRef<() => void>(() => {});
  const [failed, setFailed] = useState(false);
  const { theme } = useTheme();
  const { area, quality, garages, stories, lot } = props;
  function dispose(group: THREE.Object3D) {
    group.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        const m = o.material;
        if (Array.isArray(m)) m.forEach((v) => v.dispose());
        else m.dispose();
      }
    });
  }
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      const id = setTimeout(() => setFailed(true), 0);
      return () => clearTimeout(id);
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(10, 7.8, 11);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1, 0);
    controls.enableDamping = false;
    controls.enablePan = false;
    controls.minDistance = 8;
    controls.maxDistance = 24;
    controls.maxPolarAngle = Math.PI / 2.08;
    controls.update();
    controls.saveState();
    reset.current = () => controls.reset();
    scene.add(new THREE.HemisphereLight(0xfff4e3, 0x706b62, 2.4));
    const sun = new THREE.DirectionalLight(0xffedda, 3);
    sun.position.set(5, 10, 7);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -8;
    sun.shadow.camera.right = 8;
    sun.shadow.camera.top = 8;
    sun.shadow.camera.bottom = -8;
    scene.add(sun);
    element.appendChild(renderer.domElement);
    renderer.domElement.setAttribute(
      "aria-label",
      "Interactive 3D property illustration",
    );
    const draw = () => renderer.render(scene, camera);
    drawRef.current = draw;
    controls.addEventListener("change", draw);
    const resize = () => {
      const w = element.clientWidth,
        h = element.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      draw();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    return () => {
      observer.disconnect();
      controls.removeEventListener("change", draw);
      controls.dispose();
      if (modelRef.current) {
        dispose(modelRef.current);
        modelRef.current = null;
      }
      sceneRef.current = null;
      drawRef.current = () => {};
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    if (modelRef.current) {
      scene.remove(modelRef.current);
      dispose(modelRef.current);
    }
    modelRef.current = buildHouse(
      { area, quality, garages, stories, lot },
      theme === "dark",
    );
    scene.add(modelRef.current);
    drawRef.current();
  }, [area, quality, garages, stories, lot, theme]);
  return (
    <div className="house-visual">
      <div className="house-visual-top">
        <span className="flex items-center gap-2 text-xs font-semibold">
          <Box size={16} /> Property preview
        </span>
        <button
          type="button"
          className="text-link"
          onClick={() => reset.current()}
          disabled={failed}
          aria-label="Reset 3D view"
        >
          <RotateCcw size={15} />
          <span className="text-xs">Reset view</span>
        </button>
      </div>
      <div
        ref={host}
        className="house-canvas"
        aria-hidden={failed}
        style={failed ? { display: "none" } : undefined}
      />
      {failed && (
        <div className="house-fallback">
          <div className="fallback-roof" />
          <div
            className="fallback-wall"
            style={{
              height: stories === 2 ? 105 : 65,
              width: Math.min(170, 95 + area / 45),
            }}
          >
            <span />
            <span />
          </div>
          <p className="text-sm text-text-secondary mt-4">
            3D is unavailable on this device. Prediction still works.
          </p>
        </div>
      )}
      <div className="house-visual-bottom">
        <span>
          {area.toLocaleString()} sq ft · {stories}{" "}
          {stories === 1 ? "story" : "stories"} · {garages} garage spaces
        </span>
        <span>
          {failed
            ? "Illustrative preview"
            : "Drag to rotate · Scroll or pinch to zoom"}
        </span>
      </div>
      <p className="px-4 pb-3 text-xs text-text-muted">
        Illustrative model, not to scale.
      </p>
    </div>
  );
}
