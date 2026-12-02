// EnvironmentManager + X-stand. Diganti lewat prop `env` tanpa memuat ulang canvas atau mereset permainan.
import { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export const ENVS = { modern: 'Modern Studio', dark: 'Dark Studio', saung: 'Saung Sunda', panggung: 'Performance Stage' };
export const STAND_H = 5; // tinggi stand (satuan scene)
const mat = (c, o = {}) => <meshStandardMaterial color={c} roughness={0.7} {...o} />;

const Wall = ({ x, c, fy, w = 60, h = 30 }) => <mesh position={[x, fy + h / 2, 0]} rotation-y={Math.PI / 2} receiveShadow><planeGeometry args={[w, h]} />{mat(c)}</mesh>;

function Extras({ env, c, fy }) {
  if (env === 'modern') return <>
    <Wall x={c.x - 28} c="#f3efe8" fy={fy} /><mesh position={[c.x - 27.8, fy + 11, c.z]} rotation-y={Math.PI / 2}><planeGeometry args={[22, 10]} /><meshBasicMaterial color="#fffaf0" /></mesh>
    <directionalLight position={[-20, 18, 6]} intensity={1.2} color="#ffe6c4" /></>;
  if (env === 'dark') return <>
    <Wall x={c.x - 28} c="#1a1030" fy={fy} /><pointLight position={[c.x - 8, fy + 8, c.z - 9]} color="#8b5cf6" intensity={420} distance={50} /><pointLight position={[c.x - 6, fy + 6, c.z + 9]} color="#c4a5ff" intensity={260} distance={50} />
    <mesh position={[c.x - 27.6, fy + 9, c.z]} rotation-y={Math.PI / 2}><planeGeometry args={[18, 0.25]} /><meshBasicMaterial color="#a78bfa" /></mesh></>;
  if (env === 'saung') return <>
    <Wall x={c.x - 30} c="#a9c98f" fy={fy} />
    {[-14, -5, 5, 14].map((z) => <mesh key={z} position={[c.x - 16, fy + 8, c.z + z]} castShadow><cylinderGeometry args={[0.45, 0.5, 16, 10]} />{mat('#b79b55')}</mesh>)}
    <mesh position={[c.x - 16, fy + 16.4, c.z]} castShadow><boxGeometry args={[1, 0.8, 32]} />{mat('#7a5a30')}</mesh>
    {[[-22, -8], [-24, 6], [-20, 12]].map(([dx, dz], i) => <mesh key={i} position={[c.x + dx, fy + 2, c.z + dz]}><sphereGeometry args={[2.4, 14, 10]} />{mat('#3f7a3a')}</mesh>)}</>;
  return <> {/* panggung */}
    {[-18, -12, -6, 0, 6, 12, 18].map((z) => <mesh key={z} position={[c.x - 26, fy + 10, c.z + z]} castShadow><boxGeometry args={[1.4, 22, 5.6]} />{mat('#4a1d5e')}</mesh>)}
    <spotLight position={[c.x + 6, fy + 24, c.z]} angle={0.55} penumbra={0.6} intensity={900} color="#fff1d6" castShadow />
    <pointLight position={[c.x - 18, fy + 6, c.z - 10]} color="#e7b65c" intensity={160} distance={40} /></>;
}
const SKY = { modern: '#ebe6de', dark: '#120a1f', saung: '#cfe3c4', panggung: '#07060b' };
const FLOOR = { modern: '#b89468', dark: '#1d1330', saung: '#8a6a3f', panggung: '#2a1b3d' };

export default function Stage({ env = 'modern' }) {
  const { scene } = useGLTF('/models/kacapi.glb');
  const { b, c, fy } = useMemo(() => { const b = new THREE.Box3().setFromObject(scene); return { b, c: b.getCenter(new THREE.Vector3()), fy: b.min.y - STAND_H - 0.2 }; }, [scene]);
  useEffect(() => { scene.traverse((o) => { if (o.isMesh) o.castShadow = true; }); }, [scene]);
  const w = (b.max.x - b.min.x) * 0.7, L = Math.hypot(w, STAND_H), ang = Math.atan2(STAND_H, w), zs = (b.max.z - b.min.z) * 0.3;
  const steel = mat('#1c1a22', { metalness: 0.6, roughness: 0.4 }), top = b.min.y - 0.12;
  return (
    <>
      <color attach="background" args={[SKY[env]]} /><fog attach="fog" args={[SKY[env], 45, 110]} />
      <hemisphereLight args={['#ffffff', '#3a2a1a', env === 'dark' || env === 'panggung' ? 0.35 : 1.0]} />
      <directionalLight position={[8, 18, 6]} intensity={env === 'modern' || env === 'saung' ? 1.5 : 0.7} castShadow shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={14} shadow-camera-bottom={-14} shadow-camera-far={60} />
      <mesh rotation-x={-Math.PI / 2} position={[c.x, fy, c.z]} receiveShadow><circleGeometry args={[45, 48]} />{mat(FLOOR[env], { roughness: env === 'panggung' ? 0.3 : 0.8 })}</mesh>
      {[-zs, zs].map((dz) => ( // dua rangka X di bawah badan kacapi
        <group key={dz} position={[c.x, fy + STAND_H / 2, c.z + dz]}>
          {[ang, -ang].map((a) => <mesh key={a} rotation-z={a} castShadow><boxGeometry args={[L, 0.24, 0.24]} />{steel}</mesh>)}
          <mesh position={[0, -STAND_H / 2 + 0.1, 0]}><boxGeometry args={[w + 1.4, 0.2, 0.34]} />{steel}</mesh>
          <mesh position={[0, STAND_H / 2 - 0.08, 0]} castShadow><boxGeometry args={[w + 0.4, 0.2, 0.34]} />{steel}</mesh>
        </group>))}
      {[-w / 2, w / 2].map((dx) => <mesh key={dx} position={[c.x + dx, top - 0.08, c.z]} castShadow><boxGeometry args={[0.22, 0.2, zs * 2 + 0.4]} />{steel}</mesh>)}
      <Extras env={env} c={c} fy={fy} />
    </>
  );
}
