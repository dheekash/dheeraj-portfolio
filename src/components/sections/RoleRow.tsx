"use client";

import { useState, type ReactNode } from "react";
import { Plus } from "lucide-react";

/**
 * One role on the home page. Wide screens show every part, as before. On phones the row folds to
 * logo, dates, title and company, and the result (and the current role's scope line) opens with a
 * tap; the current role starts open. The fold lives in the CSS, keyed on `data-fold`, so the
 * button only exists there; the whole card is its tap target. A career break has nothing to open
 * and is rendered without the toggle.
 */
export function RoleRow({ className, foldable, startOpen, name, controls, children }: {
  className: string;
  foldable: boolean;
  startOpen: boolean;
  name: string;
  controls: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(startOpen);

  return (
    <li className={className} data-fold={foldable ? (open ? "open" : "shut") : undefined}>
      {children}
      {foldable && (
        <button type="button" className="brief-toggle" aria-expanded={open} aria-controls={controls} onClick={() => setOpen((o) => !o)}>
          <span className="sr-only">Result for {name}</span>
          <Plus aria-hidden size={20} strokeWidth={2} />
        </button>
      )}
    </li>
  );
}
