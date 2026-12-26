import type { CSSProperties } from "react";

/**
 * A figure written out one character at a time so its digits can pop in
 * (".t-digit" in globals.css, from Transitions.dev "Number pop-in"). The real
 * text stays in a screen-reader-only span; the split copy is hidden from
 * assistive tech. Spaces are plain text so the figure still wraps normally.
 * It is static until a parent ".PopOnView" arms it.
 */
export function PopText({ text }: { text: string }) {
  let n = 0;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="t-digit-group" aria-hidden="true">
        {[...text].map((ch, k) =>
          /\s/.test(ch) ? (
            " "
          ) : (
            <span key={k} className="t-digit" style={{ "--digit-i": n++ } as CSSProperties}>
              {ch}
            </span>
          ),
        )}
      </span>
    </>
  );
}
