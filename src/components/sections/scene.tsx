'use client';
import { Environment, OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import React, { Suspense } from 'react';

import Model from '../model-viewer';

export default function Scene() {
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 4], fov: 50 }}>
      <Suspense fallback={undefined}>
        <Environment preset="apartment" />
        <Model />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.5} />
        {/* To add environment effect to the model */}
      </Suspense>
    </Canvas>
  );
}
