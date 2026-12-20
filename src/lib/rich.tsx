import { Fragment, type ReactNode } from "react";

/** Renders text with **bold** markers as <strong>. */
export function rich(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-medium text-fg">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** Strips **bold** markers. */
export function plain(text: string) {
  return text.replace(/\*\*/g, "");
}
