"use client";

import { useEffect, useRef } from "react";

// The contour is the same path used by the existing SNOSERVICE isotipo SVG.
// No replacement or redesigned logo is introduced here.
const MARK_PATH =
  "M320 40 522 156v58L185 446l135 78 136-78v-69l-62-36 55-45 73 42v146L320 600 118 484v-62l206-143 131-95-135-78-136 78v64l70 40-55 44-81-47V156Z";

export default function HeroArtwork() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    const art = mount?.parentElement;
    if (!mount || !art) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let cleanup = () => {};

    // Three.js is already a project dependency. Load it only when the hero
    // mounts; if WebGL is unavailable the existing CSS volumetric SVG remains.
    void (async () => {
      if (motionPreference.matches) return;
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
          color: 0x45eb88,
          roughness: 0.36,
          metalness: 0.18,
          side: THREE.DoubleSide,
        });
        const edge = new THREE.MeshStandardMaterial({
          color: 0x126b3e,
          roughness: 0.5,
          metalness: 0.2,
          side: THREE.DoubleSide,
        });
        const mark = new THREE.Mesh(geometry, [front, edge]);
        const scene = new THREE.Scene();
        scene.add(mark);
        scene.add(new THREE.HemisphereLight(0xe9fff2, 0x0d301b, 2.1));
        const key = new THREE.DirectionalLight(0xffffff, 3.5);
        key.position.set(-3, 4, 6);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0x88eeb7, 2.5);
        rim.position.set(4, -2, -4);
        scene.add(rim);

        const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 40);
        camera.position.z = 10.5;

        const renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        });
        renderer.setClearAlpha(0);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
        renderer.domElement.setAttribute("aria-hidden", "true");
        mount.appendChild(renderer.domElement);

        let frame: number | null = null;
        let visible = true;
        const pauseFrame = () => {
          if (frame !== null) window.cancelAnimationFrame(frame);
          frame = null;
        };
        const draw = (time: number) => {
          frame = null;
          // One full, smooth revolution every 36 seconds, independent of scroll.
          mark.rotation.y = (time * Math.PI * 2) / 36000;
          mark.rotation.x = -0.12 + Math.sin(time / 5700) * 0.075;
          mark.rotation.z = Math.sin(time / 8200) * 0.04;
          renderer.render(scene, camera);
          if (!disposed && visible && !document.hidden && !motionPreference.matches) {
            frame = window.requestAnimationFrame(draw);
          }
        };
        const resume = () => {
          if (disposed || motionPreference.matches || !visible || document.hidden || frame !== null) return;
          frame = window.requestAnimationFrame(draw);
        };
        const resize = () => {
          const width = mount.clientWidth;
          const height = mount.clientHeight;
          if (width < 1 || height < 1) return;
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height, false);
          renderer.render(scene, camera);
          resume();
        };
        const syncPreference = () => {
          art.toggleAttribute("data-sno-webgl", !motionPreference.matches);
          if (motionPreference.matches) pauseFrame();
          else resume();
        };
        const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(
          ([entry]) => {
            visible = entry.isIntersecting;
            if (visible) resume();
            else pauseFrame();
          },
          { rootMargin: "80px" },
        );
        const resizer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(resize);
        observer?.observe(art);
        resizer?.observe(mount);
        window.addEventListener("resize", resize);
        document.addEventListener("visibilitychange", resume);
        motionPreference.addEventListener("change", syncPreference);
        resize();
        art.setAttribute("data-sno-webgl", "");
        cleanup = () => {
          pauseFrame();
          observer?.disconnect();
          resizer?.disconnect();
          window.removeEventListener("resize", resize);
          document.removeEventListener("visibilitychange", resume);
          motionPreference.removeEventListener("change", syncPreference);
          art.removeAttribute("data-sno-webgl");
          renderer.dispose();
          renderer.forceContextLoss();
          geometry.dispose();
          front.dispose();
          edge.dispose();
          renderer.domElement.remove();
        };
      } catch {
        // No WebGL or browser limitation: the static/CSS fallback is visible.
        art.removeAttribute("data-sno-webgl");
      }
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div className="snoHeroArt" aria-hidden="true">
      <div className="snoHeroObject" ref={mountRef}>
        <div className="snoHeroVolume" />
      </div>
    </div>
  );
}
