import React from "react";
import DataNetwork from "./DataNetwork.jsx";
import { HeroObject } from "./HeroObject.jsx";

/**
 * The hero scene. Two things, and only two:
 *
 *  DataNetwork — the analytical field. It is the real 3D content: a graph whose
 *    geometry and positions are derived from the distribution the rest of the
 *    page talks about, not a decorative particle cloud.
 *  HeroObject — the analyst's instrument: a small low-poly form that responds
 *    to the pointer as an instrument responds to a hand, not as a decoration.
 *
 * Deliberately absent: bloom, post-processing, environment maps, textures.
 * The depth comes from lighting, scale and overlap, not from effects.
 */
export function HeroScene({ budget, reduced }) {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 6, 7]} intensity={1.1} />
      <DataNetwork
        count={budget.nodes}
        edgeBudget={budget.edges}
        parallax={budget.parallax}
      />
      <HeroObject parallax={budget.parallax} reduced={reduced} />
    </>
  );
}

export default HeroScene;
