"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface Hero3DCanvasProps {
  onFallback?: () => void;
}

/**
 * Lightweight interactive Three.js 3D architectural lattice representing
 * the four pillars: People, Processes, Data, Technology.
 * Automatically pauses rendering when scrolled off-screen or when tab is hidden.
 */
export default function Hero3DCanvas({ onFallback }: Hero3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const testCanvas = document.createElement("canvas");
    const gl =
      testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
    if (!gl) {
      onFallback?.();
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onFallback?.();
      return;
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 6.2);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Inner faceted solid core
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#111C33"),
      roughness: 0.35,
      metalness: 0.45,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // 2. Electric Cobalt wireframe lattice around core
    const wireGeo = new THREE.IcosahedronGeometry(1.42, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#4263EB"),
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rootGroup.add(wireMesh);

    // 3. Dual precision orbital rings (Cyan & Cobalt)
    const ringOuterGeo = new THREE.TorusGeometry(2.05, 0.014, 12, 96);
    const ringOuterMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#38BDF8"),
      transparent: true,
      opacity: 0.72,
    });
    const ringOuter = new THREE.Mesh(ringOuterGeo, ringOuterMat);
    ringOuter.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);
    rootGroup.add(ringOuter);

    const ringInnerGeo = new THREE.TorusGeometry(1.74, 0.012, 12, 84);
    const ringInnerMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#4263EB"),
      transparent: true,
      opacity: 0.65,
    });
    const ringInner = new THREE.Mesh(ringInnerGeo, ringInnerMat);
    ringInner.rotation.set(-Math.PI * 0.28, Math.PI * 0.3, 0);
    rootGroup.add(ringInner);

    // 4. Geometric data nodes constellation (42 points)
    const nodeCount = 42;
    const nodePositions = new Float32Array(nodeCount * 3);
    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.25 + (i % 3) * 0.18;
      nodePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      nodePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      nodePositions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const nodesGeo = new THREE.BufferGeometry();
    nodesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(nodePositions, 3),
    );
    const nodesMat = new THREE.PointsMaterial({
      color: new THREE.Color("#38BDF8"),
      size: 0.065,
      transparent: true,
      opacity: 0.85,
    });
    const nodePoints = new THREE.Points(nodesGeo, nodesMat);
    rootGroup.add(nodePoints);

    // Subtle crisp directional + ambient lighting
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.85);
    const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.9);
    keyLight.position.set(4, 5, 6);
    const fillLight = new THREE.DirectionalLight(0x4263eb, 1.5);
    fillLight.position.set(-5, -3, 4);
    scene.add(ambient, keyLight, fillLight);

    // Pointer parallax targets
    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetRotY = Math.max(-0.45, Math.min(0.45, nx * 0.35));
      targetRotX = Math.max(-0.35, Math.min(0.35, -ny * 0.25));
    };

    const handlePointerLeave = () => {
      targetRotX = 0;
      targetRotY = 0;
    };

    container.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    container.addEventListener("pointerleave", handlePointerLeave, {
      passive: true,
    });

    let isVisibleInViewport = true;
    let isTabVisible = !document.hidden;
    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      rafId = 0;
      if (!isVisibleInViewport || !isTabVisible) return;

      const delta = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      coreMesh.rotation.y += delta * 0.28;
      coreMesh.rotation.x += delta * 0.12;

      wireMesh.rotation.y -= delta * 0.16;
      wireMesh.rotation.z += delta * 0.08;

      ringOuter.rotation.z += delta * 0.22;
      ringInner.rotation.z -= delta * 0.18;
      nodePoints.rotation.y += delta * 0.09;

      currentRotX += (targetRotX - currentRotX) * 0.08;
      currentRotY += (targetRotY - currentRotY) * 0.08;
      rootGroup.rotation.x = currentRotX;
      rootGroup.rotation.y = currentRotY;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (!rafId && isVisibleInViewport && isTabVisible) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisibleInViewport = entries[0]?.isIntersecting ?? false;
        if (isVisibleInViewport && isTabVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isVisibleInViewport && isTabVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize, { passive: true });

    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringOuterGeo.dispose();
      ringOuterMat.dispose();
      ringInnerGeo.dispose();
      ringInnerMat.dispose();
      nodesGeo.dispose();
      nodesMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onFallback]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}
