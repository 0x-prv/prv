import type * as THREE from "three";

/** Per-frame values the controller writes and the two visuals read. */
export type SharedState = {
  /** Lens centre, in the portrait group's local space. */
  lens: THREE.Vector3;
  lensRadius: { current: number };
  /** Lens footprint centre projected onto the portrait plane. */
  lensCentre: THREE.Vector2;
  /** Radius of that footprint, for the particle tint halo. */
  discR: { current: number };
  /**
   * A heavily lagged copy of `lensCentre`. The gap between the two is the
   * path the lens has just travelled, which is what the red wake is drawn
   * along; at rest the two converge and the wake disappears on its own.
   */
  trailCentre: THREE.Vector2;
  /** 0..1 wake strength, from how far the lens has outrun `trailCentre`. */
  trailStrength: { current: number };
  pointer: THREE.Vector2;
};
