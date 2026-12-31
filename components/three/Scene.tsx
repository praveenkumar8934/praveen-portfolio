"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import { AdditiveBlending, Points } from "three";
import { useMemo, useRef } from "react";
import { particles } from "./geometry";
function Sculpture({ galaxy }: { galaxy: boolean }) {
  const width = useThree((state) => state.size.width);
  const data = useMemo(() => particles(galaxy), [galaxy]),
    ref = useRef<Points>(null);
  useFrame(({ pointer }, dt) => {
    const p = ref.current!;
    p.rotation.z += Math.min(dt, 0.05) * (galaxy ? 0.045 : 0.078);
    p.rotation.x += (pointer.y * 0.45 - p.rotation.x) * 0.04;
    p.rotation.y += (pointer.x * 0.5 - p.rotation.y) * 0.04;
  });
  return (
    <points ref={ref} scale={width / 2.35} frustumCulled={false}>
      <bufferGeometry>
        {Object.entries(data).map(([k, v]) => (
          <bufferAttribute
            key={k}
            attach={"attributes-" + (k === "pos" ? "position" : k)}
            args={[v, k === "size" ? 1 : 3]}
          />
        ))}
      </bufferGeometry>
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
        vertexShader={`
 attribute float size; attribute vec3 color; varying vec3 tint;
 void main(){tint=color; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size*2.65;}`}
        fragmentShader={`
 varying vec3 tint; void main(){float f=max(0.,1.-2.*length(gl_PointCoord-.5));gl_FragColor=vec4(tint,f*.8);}`}
      />
    </points>
  );
}
export default function Scene({
  running,
  galaxy,
}: {
  running: boolean;
  galaxy: boolean;
}) {
  return (
    <Canvas
      orthographic
      frameloop={running ? "always" : "demand"}
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 800], near: 0.1, far: 2000 }}
      gl={{ alpha: true, antialias: false }}
    >
      <Sculpture galaxy={galaxy} />
      <Preload all />
    </Canvas>
  );
}
