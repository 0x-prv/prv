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
  pointer: THREE.Vector2;
};
