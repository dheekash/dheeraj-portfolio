/*
 * From Uiverse.io by Shubh0408 - https://uiverse.io/Shubh0408/angry-owl-36
 * MIT License, Copyright (c) Shubh0408 (shubham)
 *
 * Three bars that turn into a cross. The original drives this from a hidden
 * checkbox; here the menu button's aria-expanded does, so it still works from
 * the keyboard. Styles: ".uv-burger" in globals.css.
 */
export function MenuIcon() {
  return (
    <span className="uv-burger" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}
