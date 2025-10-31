import React from 'react';
import { Physics, usePlane, useBox } from '@react-three/rapier';
import { OrbitControls } from '@react-three/drei';

function Plane(props) {
  const [ref] = usePlane(() => ({ rotation: [-Math.PI / 2, 0, 0], ...props }));
  return (
    <mesh ref={ref} receiveShadow>
      <planeBufferGeometry args={[1000, 1000]} />
      <meshStandardMaterial color="#171717" />
    </mesh>
  );
}

function Box(props) {
  const [ref] = useBox(() => ({ mass: 1, ...props }));
  return (
    <mesh ref={ref} castShadow>
      <boxBufferGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
}

function Scene() {
  return (
    <Physics>
      <OrbitControls />
      <ambientLight />
      <pointLight position={[10, 10, 10]} />
      <Plane position={[0, -0.5, 0]} />
      <Box position={[0, 1, 0]} />
    </Physics>
  );
}

export default Scene;