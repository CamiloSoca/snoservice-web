"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef } from "react";

// The contour is the same path used by the existing SNOSERVICE isotipo SVG.
// No replacement or redesigned logo is introduced here.
const MARK_PATH =
  "M320 40 522 156v58L185 446l135 78 136-78v-69l-62-36 55-45 73 42v146L320 600 118 484v-62l206-143 131-95-135-78-136 78v64l70 40-55 44-81-47V156Z";

export default function HeroArtwork() {
  const mountRef = useRef<HTMLDivElement>(null);
  const pauseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    const currentArt = currentMount?.parentElement;
    const pause = pauseRef.current;
    if (!currentMount || !currentArt || !pause) return;
    const mount = currentMount;
    const art = currentArt;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let visible = !("IntersectionObserver" in window);
    let started = false;
    let paused = false;
    let cancelStart: (() => void) | undefined;
    let syncRenderer: (() => void) | undefined;
    let disposeRenderer: (() => void) | undefined;

    async function loadArtwork() {
      try {
        const [THREE, { SVGLoader }] = await Promise.all([
          import("three"),
          import("three/addons/loaders/SVGLoader.js"),
        ]);
        if (disposed) return;

        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="${MARK_PATH}"/></svg>`;
        const parser = new SVGLoader();
        const shapes = parser.parse(svg).paths.flatMap((path) => SVGLoader.createShapes(path));
        if (shapes.length === 0) return;

        const renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        });
        const geometry = new THREE.ExtrudeGeometry(shapes, {
          depth: 54,
          steps: 1,
          curveSegments: 4,
          bevelEnabled: true,
          bevelThickness: 3,
          bevelSize: 3,
          bevelSegments: 2,
        });
        geometry.computeBoundingBox();
        const center = new THREE.Vector3();
        geometry.boundingBox?.getCenter(center);
        geometry.translate(-center.x, -center.y, -center.z);
        geometry.scale(0.009, -0.009, 0.009);
        geometry.computeVertexNormals();

        const front = new THREE.MeshStandardMaterial({
          color: 0x40c476,
          roughness: 0.44,
          metalness: 0.23,
          side: THREE.DoubleSide,
        });
        const edge = new THREE.MeshStandardMaterial({
          color: 0x126b3e,
          roughness: 0.5,
          metalness: 0.2,
          side: THREE.DoubleSide,
        });
        const mark = new THREE.Mesh(geometry, [front, edge]);
        mark.rotation.x = -0.14;
        const scene = new THREE.Scene();
        scene.add(mark);
        scene.add(new THREE.HemisphereLight(0xe9fff2, 0x102d20, 1.55));
        const key = new THREE.DirectionalLight(0xfff0dc, 2.7);
        key.position.set(-3, 4, 6);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0xb2efce, 2.1);
        rim.position.set(4, -2, -4);
        scene.add(rim);

        const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 40);
        camera.position.z = 10;

        const canvas = renderer.domElement;
        renderer.setClearAlpha(0);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        canvas.setAttribute("aria-hidden", "true");

        let frame: number | null = null;
        let previousTime: number | null = null;
        let elapsed = 0;
        let contextLost = false;
        let artworkShown = false;
        let needsRedraw = true;
        const canDraw = () => visible && !document.hidden && !motionPreference.matches && !contextLost;
        const pauseFrame = () => {
          if (frame !== null) window.cancelAnimationFrame(frame);
          frame = null;
          previousTime = null;
        };
        const draw = (time: number) => {
          frame = null;
          if (!canDraw()) return;
          if (previousTime !== null) elapsed += Math.min(time - previousTime, 50);
          previousTime = paused ? null : time;
          mark.rotation.y = -0.4 + (elapsed * Math.PI * 2) / 42000;
          renderer.render(scene, camera);
          needsRedraw = false;
          if (!artworkShown) {
            art.setAttribute("data-sno-webgl", "");
            artworkShown = true;
          }
          if (!paused) frame = window.requestAnimationFrame(draw);
        };
        syncRenderer = () => {
          if (artworkShown && (contextLost || motionPreference.matches)) {
            art.removeAttribute("data-sno-webgl");
            artworkShown = false;
          }
          if (!canDraw() || (paused && artworkShown && !needsRedraw)) pauseFrame();
          else if (frame === null) frame = window.requestAnimationFrame(draw);
        };
        const resize = () => {
          const width = mount.clientWidth;
          const height = mount.clientHeight;
          if (width < 1 || height < 1) return;
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height, false);
          needsRedraw = true;
          syncRenderer?.();
        };
        const onContextLost = () => {
          contextLost = true;
          syncRenderer?.();
        };
        const onContextRestored = () => {
          contextLost = false;
          resize();
        };
        const resizer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(resize);
        disposeRenderer = () => {
          pauseFrame();
          resizer?.disconnect();
          window.removeEventListener("resize", resize);
          canvas.removeEventListener("webglcontextlost", onContextLost);
          canvas.removeEventListener("webglcontextrestored", onContextRestored);
          art.removeAttribute("data-sno-webgl");
          renderer.dispose();
          renderer.forceContextLoss();
          geometry.dispose();
          front.dispose();
          edge.dispose();
          canvas.remove();
        };
        mount.appendChild(canvas);
        canvas.addEventListener("webglcontextlost", onContextLost);
        canvas.addEventListener("webglcontextrestored", onContextRestored);
        resizer?.observe(mount);
        window.addEventListener("resize", resize);
        resize();
      } catch {
        disposeRenderer?.();
        disposeRenderer = undefined;
        syncRenderer = undefined;
      }
    }

    const canStart = () => visible && !document.hidden && !motionPreference.matches;
    const start = () => {
      cancelStart = undefined;
      if (disposed || !canStart()) return;
      started = true;
      void loadArtwork();
    };
    const syncPlayback = () => {
      syncRenderer?.();
      if (!canStart()) {
        cancelStart?.();
        cancelStart = undefined;
      } else if (!started && !cancelStart) {
        if (typeof window.requestIdleCallback === "function") {
          const task = window.requestIdleCallback(start, { timeout: 1200 });
          cancelStart = () => window.cancelIdleCallback(task);
        } else {
          const task = window.setTimeout(start, 250);
          cancelStart = () => window.clearTimeout(task);
        }
      }
    };
    const observer = "IntersectionObserver" in window ? new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    }) : null;
    const togglePause = () => {
      paused = !paused;
      pause.setAttribute("aria-pressed", String(paused));
      syncRenderer?.();
    };
    observer?.observe(mount);
    pause.addEventListener("click", togglePause);
    document.addEventListener("visibilitychange", syncPlayback);
    motionPreference.addEventListener("change", syncPlayback);
    syncPlayback();

    return () => {
      disposed = true;
      cancelStart?.();
      observer?.disconnect();
      pause.removeEventListener("click", togglePause);
      pause.setAttribute("aria-pressed", "false");
      document.removeEventListener("visibilitychange", syncPlayback);
      motionPreference.removeEventListener("change", syncPlayback);
      disposeRenderer?.();
    };
  }, []);

  return (
    <div className="snoHeroArt">
      <div className="snoHeroObject" ref={mountRef} aria-hidden="true">
        <div className="snoHeroVolume" />
      </div>
      <button className="snoHeroPause" ref={pauseRef} type="button" aria-label="Pausar giro del isotipo" aria-pressed="false">
        <Pause size={17} aria-hidden="true" />
        <Play size={17} aria-hidden="true" />
      </button>
    </div>
  );
}
