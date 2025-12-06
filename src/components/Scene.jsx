import React from 'react';
import { useTexture, MeshDistortMaterial } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import bgUrl from '../assets/bg.jpg'; // Check kurz, ob dein Bild so heißt!

const LivingBackground = () => {
  const texture = useTexture(bgUrl);
  const { viewport } = useThree();

  return (
    // FIX: Wir skalieren das Bild auf 1.2 (20% größer als der Screen)
    // Damit beim Wabern keine Ränder entstehen.
    <mesh scale={[viewport.width * 1.2, viewport.height * 1.2, 1]}>
      <planeGeometry args={[1, 1, 32, 32]} />
      
      <MeshDistortMaterial
        map={texture}
        distort={0.3}       // Ein bisschen stärker wabern
        speed={2}           // Etwas schneller für mehr Energie
        roughness={1}
        flatShading={false}
        toneMapped={false}
      />
    </mesh>
  );
};

export default function Scene() {
  return (
    <>
      <ambientLight intensity={1} />
      <LivingBackground />
    </>
  );
}