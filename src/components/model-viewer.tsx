'use client';

import { useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/Addons.js';

export default function Model() {
  const gltf = useLoader(GLTFLoader, '/models/hero.glb');
  return <primitive object={gltf.scene} scale={1.35} />;
}
