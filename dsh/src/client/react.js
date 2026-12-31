/**
 * Shared React binding. The DSH module loader supplies React through
 * factory(require); index.jsx binds it before any component renders JSX.
 */
export let React = null;

export function setReact(next) {
  React = next;
}
