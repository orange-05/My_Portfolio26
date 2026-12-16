import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

/**
 * A low-poly icosahedron — a "data prism". One deliberate, precise object:
 * 20 faces at detail 1, wireframe over a faint solid core. It is the analyst's
 * instrument, not a decoration: it reads as a measurement instrument because it
 * is small, exact and legible at a glance.
 *
 * Motion is slow and the pointer influence is damped (the camera/object eases
 * toward a target rather than snapping), so it feels like a physical object in
 * light rather than a shader reacting to the mouse. Under reduced motion it is
 * perfectly still.
 */
export function HeroObject({ parallax = 1, reduced = false }) {
  const group = useRef(null);

  useFrame(({ pointer }) => {
    const g = group.current;
    if (!g) return;

    if (reduced) {
      g.rotation.x = 0.15;
      g.rotation.y = 0.6;
      return;
    }

    // Ease toward a damped target: nothing teleports, motion never outruns the
    // pointer, and there is no per-frame trig on the pointer itself.
    const targetX = 0.15 + pointer.y * 0.18 * parallax;
    const targetY = 0.6 + pointer.x * 0.22 * parallax;
    g.rotation.x += (targetX - g.rotation.x) * 0.04;
    g.rotation.y += (targetY - g.rotation.y) * 0.04;
  });

  return (
    <group ref={group} position={[2.45, 0.1, -0.8]}>
      <mesh>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshBasicMaterial color="#6fd6c8" wireframe transparent opacity={0.42} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshBasicMaterial color="#e9dfc8" transparent opacity={0.16} />
      </mesh>
    </group>
  );
}

export default HeroObject;
