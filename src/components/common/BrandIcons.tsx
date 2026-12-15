import { siGithub } from "simple-icons";

/* The two profile marks, drawn in the text colour beside their names. */

export function GithubIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="inline-icon">
      <path d={siGithub.path} />
    </svg>
  );
}

export function LinkedinIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="inline-icon brand-linkedin">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
