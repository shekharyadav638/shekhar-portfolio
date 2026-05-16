import * as React from "react";
import { useEffect, useState } from "react";
import { Link } from "wouter";
import { profile } from "@/lib/portfolio-data";
import { FILES, FileEntry, OpenFileContext } from "./files";
import { C } from "./syntax";
import {
  Folder,
  FolderOpen,
  FileIcon,
  FilesIcon,
  SearchIcon,
  GitBranch,
  TerminalIcon,
  Bell,
  Settings,
  ChevronRight,
  ChevronDown,
  Close,
  Menu,
  Play,
  Error as ErrIcon,
  Warn,
} from "./icons";

const DEFAULT_OPEN = [
  "README.md",
  "about.md",
  "experience.json",
  "skills.yaml",
  "projects.tsx",
  "contact.tsx",
];

export function IDELayout() {
  const [openTabs, setOpenTabs] = useState<string[]>(DEFAULT_OPEN);
  const [active, setActive] = useState<string>("README.md");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [terminalOpen, setTerminalOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const update = () => {
      setIsMobile(mq.matches);
      if (mq.matches) {
        setSidebarOpen(false);
        setTerminalOpen(false);
      }
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const openFile = (id: string) => {
    if (!openTabs.includes(id)) setOpenTabs((t) => [...t, id]);
    setActive(id);
    if (isMobile) setSidebarOpen(false);
  };
  const closeTab = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setOpenTabs((tabs) => {
      const next = tabs.filter((t) => t !== id);
      if (active === id && next.length) setActive(next[next.length - 1]);
      return next;
    });
  };

  const file: FileEntry | undefined = FILES[active];

  return (
    <OpenFileContext.Provider value={openFile}>
    <div
      className="h-screen w-screen flex flex-col overflow-hidden font-mono"
      style={{ background: C.bg, color: C.text }}
    >
      <TitleBar
        onMenu={() => setSidebarOpen((v) => !v)}
        onTerminal={() => setTerminalOpen((v) => !v)}
        onContact={() => openFile("contact.tsx")}
        mobile={isMobile}
      />

      <div className="flex flex-1 min-h-0">
        <ActivityBar
          onExplorer={() => setSidebarOpen((v) => !v)}
          onTerminal={() => setTerminalOpen((v) => !v)}
        />

        {/* Sidebar — overlays on mobile, inline on desktop */}
        {sidebarOpen && (
          <>
            {isMobile && (
              <div
                className="fixed inset-0 z-40 bg-black/40"
                onClick={() => setSidebarOpen(false)}
              />
            )}
            <Sidebar
              active={active}
              onOpen={openFile}
              isMobile={isMobile}
              onClose={() => setSidebarOpen(false)}
            />
          </>
        )}

        <main className="flex-1 flex flex-col min-w-0">
          <TabBar
            tabs={openTabs}
            active={active}
            onSelect={setActive}
            onClose={closeTab}
          />

          <div className="flex-1 flex flex-col min-h-0">
            {/* Editor pane */}
            <div
              className={`flex-1 min-h-0 overflow-auto scrollbar-thin ${terminalOpen ? "" : "flex-1"}`}
              style={{ background: C.bg }}
            >
              {file ? (
                <div className="py-3">{file.raw}</div>
              ) : (
                <EmptyState />
              )}
            </div>

            {/* Terminal / output pane */}
            {terminalOpen && file && (
              <TerminalPane
                file={file}
                onClose={() => setTerminalOpen(false)}
              />
            )}
          </div>
        </main>
      </div>

      <StatusBar active={file?.lang} />
    </div>
    </OpenFileContext.Provider>
  );
}

/* ------------------------------------------------------------------ */

function TitleBar({
  onMenu,
  onTerminal,
  onContact,
  mobile,
}: {
  onMenu: () => void;
  onTerminal: () => void;
  onContact: () => void;
  mobile: boolean;
}) {
  return (
    <div
      className="h-9 flex items-center justify-between px-3 border-b text-xs select-none shrink-0"
      style={{ background: "#161b22", borderColor: C.border }}
    >
      <div className="flex items-center gap-2 min-w-0">
        {mobile && (
          <button
            onClick={onMenu}
            className="p-1 hover:bg-white/10 rounded"
            aria-label="Toggle file explorer"
          >
            <Menu className="h-4 w-4" />
          </button>
        )}
        <div className="hidden sm:flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="ml-2 text-[#7d8590] truncate font-mono">
          shekhar-yadav — portfolio
        </span>
      </div>
      <div className="flex items-center gap-2 text-[#7d8590]">
        <Link
          to="/modern"
          className="hidden md:inline-flex items-center px-2 py-0.5 rounded border border-[#30363d] hover:border-[#ff5722] hover:text-white text-[11px] font-mono transition-colors"
          title="Switch to modern animated version"
        >
          ✨ Modern UI
        </Link>
        <a
          href="/Shekhar_Yadav_CV.pdf"
          download
          className="hidden sm:inline-flex items-center px-2 py-0.5 rounded border border-[#30363d] hover:border-[#79c0ff] hover:text-white text-[11px] font-mono transition-colors"
          title="Download resume"
        >
          ↓ Resume
        </a>
        <button
          onClick={onContact}
          className="inline-flex items-center px-2 py-0.5 rounded bg-[#1f6feb] hover:bg-[#388bfd] text-white text-[11px] font-mono transition-colors"
          title="Contact me"
        >
          ✉ Contact
        </button>
        {mobile && (
          <button
            onClick={onTerminal}
            className="p-1 hover:bg-white/10 rounded text-[#7d8590] hover:text-white"
            aria-label="Toggle output panel"
            title="Toggle output"
          >
            <TerminalIcon className="h-4 w-4" />
          </button>
        )}
        <span className="hidden md:inline font-mono">v1.0.0</span>
      </div>
    </div>
  );
}

function ActivityBar({
  onExplorer,
  onTerminal,
}: {
  onExplorer: () => void;
  onTerminal: () => void;
}) {
  const items = [
    { icon: FilesIcon, label: "Explorer", onClick: onExplorer, active: true },
    { icon: SearchIcon, label: "Search", onClick: () => {} },
    { icon: GitBranch, label: "Source Control", onClick: () => {} },
    { icon: TerminalIcon, label: "Terminal", onClick: onTerminal },
  ];
  return (
    <div
      className="hidden sm:flex flex-col items-center py-2 gap-1 border-r shrink-0 w-12"
      style={{ background: C.bgActivity, borderColor: C.border }}
    >
      {items.map(({ icon: Icon, label, onClick, active }, i) => (
        <button
          key={i}
          onClick={onClick}
          title={label}
          aria-label={label}
          className={`p-2 rounded text-[#7d8590] hover:text-white transition-colors ${active ? "text-white border-l-2 border-white -ml-[2px]" : ""}`}
        >
          <Icon className="h-5 w-5" />
        </button>
      ))}
      <div className="flex-1" />
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        title="GitHub"
        className="p-2 rounded text-[#7d8590] hover:text-white"
      >
        <Bell className="h-5 w-5" />
      </a>
      <button
        title="Settings"
        className="p-2 rounded text-[#7d8590] hover:text-white"
      >
        <Settings className="h-5 w-5" />
      </button>
    </div>
  );
}

function Sidebar({
  active,
  onOpen,
  isMobile,
  onClose,
}: {
  active: string;
  onOpen: (id: string) => void;
  isMobile: boolean;
  onClose: () => void;
}) {
  const [srcOpen, setSrcOpen] = useState(true);
  return (
    <aside
      className={`${isMobile ? "fixed left-0 top-9 bottom-6 z-50 w-64 shadow-2xl" : "w-60 shrink-0"} border-r overflow-y-auto scrollbar-thin`}
      style={{ background: C.bgSidebar, borderColor: C.border }}
    >
      <div className="px-3 pt-3 pb-2 flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-widest text-[#7d8590]">
          Explorer
        </span>
        {isMobile && (
          <button onClick={onClose} className="text-[#7d8590] hover:text-white">
            <Close className="h-4 w-4" />
          </button>
        )}
      </div>
      <div className="px-2 pb-4 text-sm">
        <div className="flex items-center gap-1 px-1 py-1 text-[#e6edf3] font-semibold">
          <ChevronDown className="h-3.5 w-3.5" />
          <Folder className="h-4 w-4 text-[#79c0ff]" />
          <span className="ml-1">portfolio</span>
        </div>
        <FileItem
          id="README.md"
          name="README.md"
          active={active}
          onOpen={onOpen}
          depth={1}
        />
        <button
          onClick={() => setSrcOpen((v) => !v)}
          className="flex items-center gap-1 px-1 py-1 text-[#e6edf3] w-full hover:bg-white/[0.04] rounded"
          style={{ paddingLeft: 12 }}
        >
          {srcOpen ? (
            <ChevronDown className="h-3.5 w-3.5" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5" />
          )}
          {srcOpen ? (
            <FolderOpen className="h-4 w-4 text-[#79c0ff]" />
          ) : (
            <Folder className="h-4 w-4 text-[#79c0ff]" />
          )}
          <span className="ml-1">src</span>
        </button>
        {srcOpen && (
          <>
            <FileItem
              id="about.md"
              name="about.md"
              active={active}
              onOpen={onOpen}
              depth={2}
            />
            <FileItem
              id="experience.json"
              name="experience.json"
              active={active}
              onOpen={onOpen}
              depth={2}
            />
            <FileItem
              id="education.json"
              name="education.json"
              active={active}
              onOpen={onOpen}
              depth={2}
            />
            <FileItem
              id="skills.yaml"
              name="skills.yaml"
              active={active}
              onOpen={onOpen}
              depth={2}
            />
            <FileItem
              id="projects.tsx"
              name="projects.tsx"
              active={active}
              onOpen={onOpen}
              depth={2}
            />
            <FileItem
              id="achievements.md"
              name="achievements.md"
              active={active}
              onOpen={onOpen}
              depth={2}
            />
            <FileItem
              id="certifications.md"
              name="certifications.md"
              active={active}
              onOpen={onOpen}
              depth={2}
            />
            <FileItem
              id="contact.tsx"
              name="contact.tsx"
              active={active}
              onOpen={onOpen}
              depth={2}
            />
          </>
        )}
      </div>

      <div className="px-3 pt-4 pb-2 border-t border-[#30363d]">
        <span className="text-[10px] uppercase tracking-widest text-[#7d8590]">
          Outline
        </span>
        <div className="mt-2 text-xs text-[#7d8590] space-y-1 font-mono">
          <div>→ {profile.role}</div>
          <div>→ {profile.location}</div>
          <a
            href="/Shekhar_Yadav_CV.pdf"
            download
            className="block text-[#7ee787] hover:text-[#79c0ff]"
          >
            ↓ resume.pdf
          </a>
        </div>
      </div>
    </aside>
  );
}

function FileItem({
  id,
  name,
  active,
  onOpen,
  depth,
}: {
  id: string;
  name: string;
  active: string;
  onOpen: (id: string) => void;
  depth: number;
}) {
  const ext = name.split(".").pop() || "";
  const colorMap: Record<string, string> = {
    md: "#79c0ff",
    json: "#f0b429",
    yaml: "#a371f7",
    tsx: "#79c0ff",
    ts: "#79c0ff",
  };
  const isActive = active === id;
  return (
    <button
      onClick={() => onOpen(id)}
      className={`flex items-center gap-1.5 w-full text-left py-1 rounded hover:bg-white/[0.04] ${isActive ? "bg-white/[0.06] text-white" : "text-[#c9d1d9]"}`}
      style={{ paddingLeft: depth * 12 + 4 }}
    >
      <FileIcon
        className="h-3.5 w-3.5 shrink-0"
        style={{ color: colorMap[ext] || "#7d8590" }}
      />
      <span className="text-[13px] truncate">{name}</span>
    </button>
  );
}

function TabBar({
  tabs,
  active,
  onSelect,
  onClose,
}: {
  tabs: string[];
  active: string;
  onSelect: (id: string) => void;
  onClose: (id: string, e?: React.MouseEvent) => void;
}) {
  return (
    <div
      className="flex overflow-x-auto scrollbar-thin border-b shrink-0"
      style={{ background: "#161b22", borderColor: C.border }}
    >
      {tabs.map((id) => {
        const f = FILES[id];
        if (!f) return null;
        const isActive = id === active;
        return (
          <div
            key={id}
            role="tab"
            aria-selected={isActive}
            className={`group flex items-center border-r whitespace-nowrap ${
              isActive ? "text-white" : "text-[#7d8590] hover:text-[#c9d1d9]"
            }`}
            style={{
              background: isActive ? C.bg : "transparent",
              borderRight: `1px solid ${C.border}`,
              borderTop: isActive ? `2px solid #1f6feb` : "2px solid transparent",
              marginTop: -1,
            }}
          >
            <button
              type="button"
              onClick={() => onSelect(id)}
              className="flex items-center gap-2 pl-3 pr-1 py-2 text-[13px] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb] rounded-sm"
            >
              <FileIcon
                className="h-3.5 w-3.5 shrink-0"
                style={{
                  color: id.endsWith(".json")
                    ? "#f0b429"
                    : id.endsWith(".yaml")
                      ? "#a371f7"
                      : "#79c0ff",
                }}
              />
              <span>{f.name}</span>
            </button>
            <button
              type="button"
              onClick={(e) => onClose(id, e)}
              className="mr-2 ml-1 opacity-60 sm:opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-white/10 rounded p-0.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
              aria-label={`Close ${f.name}`}
            >
              <Close className="h-3 w-3" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

function TerminalPane({
  file,
  onClose,
}: {
  file: FileEntry;
  onClose: () => void;
}) {
  return (
    <div
      className="border-t flex flex-col"
      style={{
        background: C.bgTerminal,
        borderColor: C.border,
        height: "55%",
        minHeight: 240,
      }}
    >
      <div
        className="flex items-center justify-between px-3 py-1.5 border-b text-xs"
        style={{ borderColor: C.border }}
      >
        <div className="flex items-center gap-4">
          <span className="text-white border-b-2 border-[#1f6feb] pb-1 px-1 font-mono">
            OUTPUT
          </span>
          <span className="text-[#7d8590] font-mono hidden sm:inline">
            TERMINAL
          </span>
          <span className="text-[#7d8590] font-mono hidden md:inline">
            PROBLEMS
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="text-[#7ee787] hover:text-white"
            title="Run"
            aria-label="Run"
          >
            <Play className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={onClose}
            className="text-[#7d8590] hover:text-white"
            aria-label="Close terminal"
          >
            <Close className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-auto scrollbar-thin">
        <file.Rendered />
      </div>
    </div>
  );
}

function StatusBar({ active }: { active?: string }) {
  return (
    <div
      className="h-6 flex items-center justify-between px-3 text-[11px] shrink-0 font-mono"
      style={{ background: C.bgStatus, color: "white" }}
    >
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1">
          <GitBranch className="h-3 w-3" /> main
        </span>
        <span className="flex items-center gap-1 opacity-90">
          <ErrIcon className="h-3 w-3" /> 0
        </span>
        <span className="flex items-center gap-1 opacity-90">
          <Warn className="h-3 w-3" /> 0
        </span>
      </div>
      <div className="flex items-center gap-3">
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline hover:underline"
        >
          in/shekharryadav
        </a>
        <span className="hidden md:inline opacity-90">UTF-8</span>
        <span className="opacity-90">{active || "Plain Text"}</span>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex items-center justify-center h-full text-[#7d8590] font-mono text-sm">
      No file open. Pick one from the explorer.
    </div>
  );
}
