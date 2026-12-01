'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

function getThemeColors() {
  if (typeof window === 'undefined') {
    return { accent: '#95EC33', isLight: false };
  }
  const root = document.documentElement;
  const val = getComputedStyle(root).getPropertyValue('--accent-lime').trim();
  const isLight = root.getAttribute('data-mode') === 'light';
  return {
    accent: /^#[0-9A-Fa-f]{6}$/.test(val) ? val : '#95EC33',
    isLight,
  };
}

export function ThreeScrollStage() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer | null = null;

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7.6);

    const { accent, isLight } = getThemeColors();
    const accentColor = new THREE.Color(accent);

    const ambientLight = new THREE.AmbientLight(0xffffff, isLight ? 0.9 : 0.55);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(accentColor, isLight ? 10 : 18, 28);
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xffffff, isLight ? 4 : 6, 22);
    rimLight.position.set(-4, -3, 3);
    scene.add(rimLight);

    const rig = new THREE.Group();
    rig.position.set(2.4, -0.2, 0);
    scene.add(rig);

    const coreGeo = new THREE.IcosahedronGeometry(1.22, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: isLight ? 0xd9ddd6 : 0x151814,
      roughness: 0.34,
      metalness: isLight ? 0.35 : 0.78,
      flatShading: true,
      transparent: true,
      opacity: isLight ? 0.55 : 0.92,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rig.add(coreMesh);

    const wireGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.5, 1));
    const wireMat = new THREE.LineBasicMaterial({
      color: isLight ? 0x2d3a22 : accentColor,
      transparent: true,
      opacity: isLight ? 0.22 : 0.34,
    });
    const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
    rig.add(wireMesh);

    const ringGeo = new THREE.TorusGeometry(2.08, 0.018, 12, 84);
    const ringMat = new THREE.MeshBasicMaterial({
      color: isLight ? 0x455a34 : accentColor,
      transparent: true,
      opacity: isLight ? 0.18 : 0.24,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    rig.add(ringMesh);

    const particleCount = 68;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: isLight ? 0x3a4a2b : accentColor,
      size: 0.048,
      transparent: true,
      opacity: isLight ? 0.32 : 0.42,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const syncModeMaterials = () => {
      const next = getThemeColors();
      const nextAccent = new THREE.Color(next.accent);
      ambientLight.intensity = next.isLight ? 0.9 : 0.55;
      keyLight.color.copy(nextAccent);
      keyLight.intensity = next.isLight ? 10 : 18;
      coreMat.color.setHex(next.isLight ? 0xd9ddd6 : 0x151814);
      coreMat.metalness = next.isLight ? 0.35 : 0.78;
      coreMat.opacity = next.isLight ? 0.55 : 0.92;
      wireMat.color.copy(next.isLight ? new THREE.Color(0x2d3a22) : nextAccent);
      wireMat.opacity = next.isLight ? 0.22 : 0.34;
      ringMat.color.copy(next.isLight ? new THREE.Color(0x455a34) : nextAccent);
      ringMat.opacity = next.isLight ? 0.18 : 0.24;
      particleMat.color.copy(next.isLight ? new THREE.Color(0x3a4a2b) : nextAccent);
      particleMat.opacity = next.isLight ? 0.32 : 0.42;
    };

    const observer = new MutationObserver(syncModeMaterials);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-mode', 'data-theme', 'style'],
    });

    let scrollProgress = 0;
    let targetScroll = 0;
    let mouseX = 0;
    let mouseY = 0;

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      if (!renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      scrollProgress += (targetScroll - scrollProgress) * 0.06;

      const isMobile = window.innerWidth < 768;
      const baseX = isMobile ? 0.9 : Math.cos(scrollProgress * Math.PI * 1.4) * 2.7;
      const baseY = isMobile ? 0.4 : (0.5 - scrollProgress) * 1.8;
      const scale = isMobile ? 0.65 : 0.96 + Math.sin(scrollProgress * Math.PI) * 0.22;

      rig.position.x += (baseX + mouseX * 0.28 - rig.position.x) * 0.05;
      rig.position.y += (baseY - mouseY * 0.22 - rig.position.y) * 0.05;
      rig.scale.setScalar(scale);

      if (!prefersReduced) {
        coreMesh.rotation.y = elapsed * 0.18 + scrollProgress * Math.PI * 3.2;
        coreMesh.rotation.x = elapsed * 0.1 + scrollProgress * Math.PI * 1.6;
        wireMesh.rotation.y = -elapsed * 0.12 + scrollProgress * Math.PI * 2.4;
        wireMesh.rotation.z = scrollProgress * Math.PI * 1.8;
        ringMesh.rotation.z = elapsed * 0.22 + scrollProgress * 4;
        particles.rotation.y = elapsed * 0.03 + scrollProgress * 0.8;
      }

      renderer?.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-70"
    />
  );
}
