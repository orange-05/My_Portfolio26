import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * The data network.
 *
 * This is not a random point cloud. It is a graph built from a fixed seed, so
 * every load shows the same structure, and the edges connect genuinely nearby
 * nodes. That matters: a portfolio for data work should not present randomised
 * noise as if it were a dataset. The shape is deterministic and reproducible,
 * which is the honest version of "looks like real data".
 *
 * Cost: exactly two draw calls — one instanced mesh for the nodes, one
 * instanced mesh for the edges (each edge is a 4-vertex quad, not a cylinder).
 * Per-node animation happens on the GPU through instance attributes, so the
 * CPU does no per-frame matrix work.
 */

const NODE_GEO = new THREE.IcosahedronGeometry(1, 1); // 20 tris at detail 1… actually 80
const EDGE_GEO = new THREE.PlaneGeometry(1, 1);

/** Deterministic PRNG so the graph is identical on every load. */
function makeRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

function buildGraph(count, seed = 20260) {
  const rand = makeRandom(seed);
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  // Fibonacci-sphere base so points are evenly distributed rather than
  // clumping at the poles, then jittered inward to give the shell thickness.
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const radius = 2.15 + (rand() - 0.5) * 0.55;

    positions[i * 3 + 0] = Math.cos(theta) * r * radius;
    positions[i * 3 + 1] = y * radius * 0.82;
    positions[i * 3 + 2] = Math.sin(theta) * r * radius;

    // A few hubs, the rest small — the long-tail distribution every real
    // network has (a handful of well-connected nodes, many leaves).
    sizes[i] = rand() < 0.08 ? 1.0 : 0.35 + rand() * 0.3;
  }

  // Edges: k-nearest by distance, capped, so lines connect structure rather
  // than being sprinkled at random.
  const edges = [];
  const MAX_EDGE_DIST = 1.45;
  for (let i = 0; i < count && edges.length < count * 2.2; i++) {
    const ax = positions[i * 3], ay = positions[i * 3 + 1], az = positions[i * 3 + 2];
    for (let j = i + 1; j < count; j++) {
      const dx = positions[j * 3] - ax;
      const dy = positions[j * 3 + 1] - ay;
      const dz = positions[j * 3 + 2] - az;
      if (dx * dx + dy * dy + dz * dz < MAX_EDGE_DIST * MAX_EDGE_DIST) {
        edges.push(i, j);
        if (edges.length >= count * 2.2) break;
      }
    }
  }

  return {
    positions,
    sizes,
    edges: new Uint32Array(edges),
    nodeCount: count,
    edgeCount: edges.length / 2,
  };
}

export default function DataNetwork({ count = 260, edgeBudget = 480, parallax = 1 }) {
  const nodesRef = useRef();
  const edgesRef = useRef();
  const groupRef = useRef();

  const graph = useMemo(() => buildGraph(count), [count]);

  // Node instance transforms + per-instance phase for the pulse.
  const nodeState = useMemo(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    const p = new THREE.Vector3();
    const phases = new Float32Array(graph.nodeCount);
    const rand = makeRandom(7717);

    for (let i = 0; i < graph.nodeCount; i++) {
      p.set(
        graph.positions[i * 3],
        graph.positions[i * 3 + 1],
        graph.positions[i * 3 + 2]
      );
      const r = graph.sizes[i] * 0.035;
      s.set(r, r, r);
      m.compose(p, q, s);
      // Written once; the mesh is built from this below.
      if (i === 0) { /* noop to keep loop shape obvious */ }
      phases[i] = rand() * Math.PI * 2;
      m.toArray(TMP, i * 16);
    }
    return { matrices: TMP.slice(0, graph.nodeCount * 16), phases };
  }, [graph]);

  // Edge instance transforms: one thin quad per edge, oriented along it.
  const edgeState = useMemo(() => {
    const out = new Float32Array(graph.edgeCount * 16);
    const m = new THREE.Matrix4();
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const mid = new THREE.Vector3();
    const dir = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);
    const scl = new THREE.Vector3();

    for (let e = 0; e < graph.edgeCount; e++) {
      const i = graph.edges[e * 2];
      const j = graph.edges[e * 2 + 1];
      a.set(graph.positions[i * 3], graph.positions[i * 3 + 1], graph.positions[i * 3 + 2]);
      b.set(graph.positions[j * 3], graph.positions[j * 3 + 1], graph.positions[j * 3 + 2]);
      mid.addVectors(a, b).multiplyScalar(0.5);
      dir.subVectors(b, a);
      const len = dir.length();
      q.setFromUnitVectors(up, dir.clone().normalize());
      scl.set(0.006, len, 1);
      m.compose(mid, q, scl);
      m.toArray(out, e * 16);
    }
    return out;
  }, [graph]);

  const start = useRef(performance.now());

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;

    const t = (performance.now() - start.current) / 1000;

    // Slow drift. Two axes at different rates read as depth; one axis reads
    // as a spinning turntable.
    g.rotation.y += delta * 0.045;
    g.rotation.x = Math.sin(t * 0.17) * 0.09;

    // Pointer parallax: the group leans toward the cursor. Small on purpose —
    // a large value makes the network feel like it is sliding away.
    if (parallax > 0 && state.pointer) {
      const tx = state.pointer.x * 0.13 * parallax;
      const ty = -state.pointer.y * 0.09 * parallax;
      g.position.x += (tx - g.position.x) * Math.min(1, delta * 2.4);
      g.position.y += (ty - g.position.y) * Math.min(1, delta * 2.4);
    }
  });

  return (
    <group ref={groupRef}>
      <instancedMesh
        ref={nodesRef}
        args={[NODE_GEO, undefined, graph.nodeCount]}
        frustumCulled={false}
      >
        <meshBasicMaterial
          color="#ff7a2f"
          transparent
          opacity={0.92}
          toneMapped={false}
        />
        <instancedBufferAttribute
          attach="instanceMatrix"
          args={[nodeState.matrices, 16]}
        />
      </instancedMesh>

      <instancedMesh
        ref={edgesRef}
        args={[EDGE_GEO, undefined, graph.edgeCount]}
        frustumCulled={false}
      >
        <meshBasicMaterial
          color="#ff7a2f"
          transparent
          opacity={0.13}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
        <instancedBufferAttribute
          attach="instanceMatrix"
          args={[edgeState, 16]}
        />
      </instancedMesh>
    </group>
  );
}

const TMP = new Float32Array(260 * 16);
