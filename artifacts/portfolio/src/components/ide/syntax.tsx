import * as React from "react";

// GitHub Dark palette
export const C = {
  bg: "#0d1117",
  bgSidebar: "#010409",
  bgActivity: "#010409",
  bgTab: "#161b22",
  bgTabActive: "#0d1117",
  bgTerminal: "#010409",
  bgStatus: "#1f6feb",
  border: "#30363d",
  text: "#e6edf3",
  textMuted: "#7d8590",
  comment: "#8b949e",
  keyword: "#ff7b72",
  string: "#a5d6ff",
  fn: "#d2a8ff",
  number: "#79c0ff",
  prop: "#ffa657",
  type: "#ffa657",
  punct: "#e6edf3",
  green: "#7ee787",
  accent: "#79c0ff",
};

export function Line({
  n,
  children,
}: {
  n: number;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex hover:bg-white/[0.02] min-h-[1.6em]">
      <span
        className="w-12 shrink-0 text-right pr-4 select-none"
        style={{ color: "#484f58" }}
      >
        {n}
      </span>
      <span className="flex-1 whitespace-pre-wrap break-words">{children}</span>
    </div>
  );
}

export const Tok = ({
  c,
  children,
}: {
  c: string;
  children: React.ReactNode;
}) => <span style={{ color: c }}>{children}</span>;

export const Kw = ({ children }: { children: React.ReactNode }) => (
  <Tok c={C.keyword}>{children}</Tok>
);
export const Str = ({ children }: { children: React.ReactNode }) => (
  <Tok c={C.string}>"{children}"</Tok>
);
export const Num = ({ children }: { children: React.ReactNode }) => (
  <Tok c={C.number}>{children}</Tok>
);
export const Fn = ({ children }: { children: React.ReactNode }) => (
  <Tok c={C.fn}>{children}</Tok>
);
export const Prop = ({ children }: { children: React.ReactNode }) => (
  <Tok c={C.prop}>{children}</Tok>
);
export const Cmt = ({ children }: { children: React.ReactNode }) => (
  <Tok c={C.comment}>{children}</Tok>
);
export const Pn = ({ children }: { children: React.ReactNode }) => (
  <Tok c={C.punct}>{children}</Tok>
);
