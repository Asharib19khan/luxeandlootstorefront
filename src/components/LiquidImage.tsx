"use client";

import React, { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

// Custom Shader Material for Liquid Distortion
const LiquidShaderMaterial = {
  uniforms: {
    uTexture: { value: null },
    uTime: { value: 0 },
    uHover: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uResolution: { value: new THREE.Vector2(1, 1) },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
    fragmentShader: `
    uniform sampler2D uTexture;
    uniform float uTime;
    uniform float uHover;
    uniform vec2 uMouse;
    uniform vec2 uResolution;
    
    varying vec2 vUv;
    
    void main() {
      vec2 uv = vUv;
      
      // Calculate distance to mouse
      float dist = distance(uv, uMouse);
      
      // Create a wave effect based on hover and time
      float wave = sin(dist * 10.0 - uTime * 2.0) * 0.05 * uHover;
      
      // Distort UVs
      vec2 distortedUv = uv + vec2(wave, wave) * exp(-dist * 5.0);
      
      // Chromatic aberration
      float r = texture2D(uTexture, distortedUv + vec2(0.005 * uHover, 0.0)).r;
      float g = texture2D(uTexture, distortedUv).g;
      float b = texture2D(uTexture, distortedUv - vec2(0.005 * uHover, 0.0)).b;
      
      vec4 texColor = vec4(r, g, b, 1.0);
      
      // Liquid Gold tint reflection effect based on wave amplitude and hover
      vec3 goldColor = vec3(0.968, 0.905, 0.807); // Champagne Gold
      float goldIntensity = max(0.0, wave * 15.0 * exp(-dist * 3.0)) * uHover;
      
      vec3 finalColor = mix(texColor.rgb, goldColor, goldIntensity * 0.8);
      
      gl_FragColor = vec4(finalColor, 1.0);
    }
  `,
};

function ImagePlane({ src, alt }: { src: string; alt: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const texture = useTexture(src);
  
  const [hovered, setHovered] = useState(false);
  const targetHover = useRef(0);
  
  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uTime: { value: 0 },
      uHover: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(1, 1) },
    }),
    [texture]
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      
      // Smoothly interpolate hover state
      targetHover.current = THREE.MathUtils.lerp(
        targetHover.current,
        hovered ? 1 : 0,
        0.1
      );
      materialRef.current.uniforms.uHover.value = targetHover.current;
    }
  });

  const handlePointerMove = (e: any) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uMouse.value.x = e.uv.x;
      materialRef.current.uniforms.uMouse.value.y = e.uv.y;
    }
  };

  return (
    <mesh
      ref={meshRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onPointerMove={handlePointerMove}
    >
      <planeGeometry args={[1, 1, 32, 32]} />
      <shaderMaterial
        ref={materialRef}
        args={[{
          uniforms: uniforms,
          vertexShader: LiquidShaderMaterial.vertexShader,
          fragmentShader: LiquidShaderMaterial.fragmentShader,
        }]}
      />
    </mesh>
  );
}

interface LiquidImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function LiquidImage({ src, alt, className = "" }: LiquidImageProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 1], fov: 45 }}
        style={{ width: "100%", height: "100%" }}
        // Increase pixel ratio for crispness but limit to 2 for performance
        dpr={[1, 2]} 
      >
        <React.Suspense fallback={null}>
          <ImagePlane src={src} alt={alt} />
        </React.Suspense>
      </Canvas>
      {/* Fallback overlay screen reader text */}
      <span className="sr-only">{alt}</span>
    </div>
  );
}
