/*
 * From Uiverse.io by kennyotsu - https://uiverse.io/kennyotsu/fresh-lizard-20
 * MIT License, Copyright (c) kennyotsu (kotsu)
 *
 * The rotating-word loader, used in the hero. Styles: ".uv-loader" in portfolio.css. It plays three
 * passes and then stays on "dashboards", so it never moves for more than about 12 seconds.
 */

/* Exactly four: the keyframes step through four words and back to the first. */
const WORDS = ["dashboards", "data pipelines", "lakehouses", "semantic models"];

export function WordLoader() {
  return (
    <div className="uv-loader-card">
      <p className="sr-only">Building {WORDS.slice(0, -1).join(", ")} and {WORDS[WORDS.length - 1]}.</p>
      <div className="uv-loader" aria-hidden="true">
        <p>Building</p>
        <div className="uv-words">
          {[...WORDS, WORDS[0]].map((word, i) => (
            <span key={i} className="uv-word">{word}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
