import { useEffect, useRef } from "react";
import * as THREE from "three";

// Concentric rings tilted like a tree-trunk cross-section / topographic
// contour map — the one Three.js visual on the whole site, used only
// in the hero. Recolored to the vivid aurora palette and scaled up for
// more presence.
const RING_COLORS = [0x34d399, 0xa3e635, 0x2dd4bf, 0x6ee7b7, 0xfbbf24, 0xf3f6f2];

export default function HeroScene({ className = "" }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = container.clientWidth;
    let height = container.clientHeight;
    if (width === 0 || height === 0) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 6.4);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.rotation.x = 1.05;

    const ringCount = 7;
    const rings = [];
    for (let i = 0; i < ringCount; i++) {
      const radius = 1.05 + i * 0.44;
      const tubeRadius = 0.014 + i * 0.003;
      const geometry = new THREE.TorusGeometry(radius, tubeRadius, 12, 96);
      const material = new THREE.MeshBasicMaterial({
        color: RING_COLORS[i % RING_COLORS.length],
        transparent: true,
        opacity: 0.95 - i * 0.07,
        blending: THREE.AdditiveBlending,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.userData.speed = 0.0017 + i * 0.0007 * (i % 2 === 0 ? 1 : -1);
      group.add(mesh);
      rings.push(mesh);
    }

    const dustCount = width < 500 ? 140 : 300;
    const positions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = 2.4 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 2.6;
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * r;
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const dustMaterial = new THREE.PointsMaterial({
      color: 0x6ee7b7,
      size: 0.03,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const dust = new THREE.Points(dustGeometry, dustMaterial);
    group.add(dust);

    scene.add(group);

    let frameId;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    function handlePointerMove(event) {
      const rect = container.getBoundingClientRect();
      target.x = (((event.clientX - rect.left) / rect.width) * 2 - 1) * 0.32;
      target.y = (((event.clientY - rect.top) / rect.height) * 2 - 1) * 0.2;
    }
    if (!prefersReduced) {
      window.addEventListener("pointermove", handlePointerMove);
    }

    const clock = new THREE.Clock();

    function animate() {
      const elapsed = clock.getElapsedTime();
      current.x += (target.x - current.x) * 0.045;
      current.y += (target.y - current.y) * 0.045;

      if (!prefersReduced) {
        rings.forEach((mesh) => {
          mesh.rotation.z += mesh.userData.speed;
        });
        dust.rotation.y += 0.0011;
        group.position.y = Math.sin(elapsed * 0.4) * 0.1;
      }
      group.rotation.y = current.x;
      group.rotation.x = 1.05 + current.y;

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    }
    animate();

    function handleResize() {
      width = container.clientWidth;
      height = container.clientHeight;
      if (width === 0 || height === 0) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    }
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      if (!prefersReduced) window.removeEventListener("pointermove", handlePointerMove);
      rings.forEach((mesh) => {
        mesh.geometry.dispose();
        mesh.material.dispose();
      });
      dustGeometry.dispose();
      dustMaterial.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className={`h-full w-full ${className}`} aria-hidden="true" />;
}
