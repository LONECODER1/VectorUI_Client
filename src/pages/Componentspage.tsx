import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TbCode, TbEye, TbBox, TbCopy, TbCheck,
  TbPackage, TbBrandNpm, TbChevronRight, TbSearch,
  TbLayoutSidebarLeftExpand, TbX, TbMenu2
} from "react-icons/tb";
import { HiSparkles } from "react-icons/hi2";
import { SiValorant } from "react-icons/si";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import LiveComponentPreview from "../components/LiveComponentPreview";

// ── Copy button ──
function CopyBtn({ text }) {
  const [copied, setCopied] = useState(false);

  const handle = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handle}
      className="flex items-center gap-1.5 text-[11px] text-white/30 hover:text-white/60 transition-colors bg-transparent border-none cursor-pointer px-2 py-1 rounded-lg hover:bg-white/[0.04]"
    >
      {copied ? <TbCheck size={13} className="text-[#3be8ff]" /> : <TbCopy size={13} />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

// ── Code block ──
function CodeBlock({ code, lang = "jsx" }) {
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ background: "#060f11", border: "1px solid rgba(255,255,255,0.06)" }}
    >
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.05]">
        <span className="text-[10px] text-white/25 font-mono uppercase tracking-widest">{lang}</span>
        <CopyBtn text={code} />
      </div>
      <pre className="px-4 py-3.5 text-[12px] font-mono text-green-300 leading-relaxed overflow-x-auto whitespace-pre">
        {code}
      </pre>
    </div>
  );
}

// ── Empty / Guide state ──
function GuidePanel() {
  const { userData } = useSelector((state: any) => state.user)
  return (
    <div className="flex flex-col items-center justify-center h-full px-6 sm:px-8 text-center py-10 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full"
      >
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#3be8ff]/[0.07] border border-[#3be8ff]/15 flex items-center justify-center mx-auto mb-5 sm:mb-6">
          <TbPackage size={24} className="text-[#3be8ff]/60" />
        </div>

        {userData ? (
          <>
            <h2 className="text-base sm:text-lg font-bold mb-2 text-white/80">
              Select a component
            </h2>
            <p className="text-white/35 text-xs sm:text-sm mb-8 sm:mb-10 max-w-sm mx-auto leading-relaxed">
              Click any component from the sidebar to see its preview, code, and usage guide.
            </p>
          </>
        ) : (
          <>

            <h2 className="text-base sm:text-lg font-bold mb-2 text-white/80">
              Sign in to explore components
            </h2>
            <p className="text-white/35 text-xs sm:text-sm mb-8 sm:mb-10 max-w-sm mx-auto leading-relaxed">
              Sign in first to browse prebuilt components, live previews, and usage guides.
            </p>
          </>
        )}



        <p className="text-white/20 text-xs">
          ← Select a component from the sidebar to get started
        </p>
      </motion.div>
    </div>
  );
}

// ── Detail panel ──
function DetailPanel({ component, onBack }) {
  const [activeTab, setActiveTab] = useState("preview");

  const importCode = `import { ${component.name} } from "@adityagupta1112004/vector-ui-lib";`;
  const usageCode = `import { ${component.name} } from "@adityagupta1112004/vector-ui-lib";\n\nexport default function App() {\n  return (\n    <div>\n      <${component.name}${component.props?.length
      ? `\n        ${component.props.map((p) => `${p}={/* value */}`).join("\n        ")}`
      : ""
    } />\n    </div>\n  );\n}`;

  return (
    <motion.div
      key={component._id}
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col h-full"
    >
      {/* Header */}
      <div className="flex items-start sm:items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-white/[0.06] gap-3 flex-wrap">
        <div className="flex items-center gap-3 min-w-0">
          {/* Back button on mobile */}
          {onBack && (
            <button
              onClick={onBack}
              className="sm:hidden flex items-center justify-center w-8 h-8 rounded-xl bg-white/[0.05] border border-white/[0.08] text-white/50 hover:text-white/80 transition-colors cursor-pointer shrink-0"
            >
              <TbX size={14} />
            </button>
          )}
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold text-white truncate">{component.name}</h2>
            <p className="text-white/35 text-[11px] sm:text-xs mt-0.5 truncate">
              {component.props?.length > 0
                ? `Props: ${component.props.join(", ")}`
                : "No props"}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div
          className="flex gap-1 rounded-xl p-1 overflow-x-auto shrink-0"
          style={{ background: "rgba(0,0,0,0.3)" }}
        >
          {[
            { id: "preview", icon: TbEye, label: "Preview" },
            { id: "stories", icon: TbBox, label: "Stories" },
            { id: "code", icon: TbCode, label: "Code" },
            { id: "guide", icon: TbBox, label: "Guide" },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all capitalize cursor-pointer border-none whitespace-nowrap"
              style={{
                background: activeTab === id ? "rgba(59,232,255,0.15)" : "transparent",
                color: activeTab === id ? "#3be8ff" : "rgba(255,255,255,0.35)",
              }}
            >
              <Icon size={11} /> {label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        <AnimatePresence mode="wait">
          {activeTab === "preview" && (
            <motion.div key="preview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <LiveComponentPreview code={component.code} />
            </motion.div>
          )}

          {activeTab === "stories" && (
            <motion.div key="stories" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
              {component.variations && component.variations.length > 0 ? (
                component.variations.map((variation: any, i: number) => (
                  <div key={i}>
                    <h3 className="text-sm font-semibold text-white/70 mb-4 pb-2 border-b border-white/[0.05] capitalize">
                      {variation.name} Variations
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {(variation.options || []).map((opt: any, j: number) => {
                        const isRich = typeof opt === "object" && opt !== null;
                        const label = isRich ? opt.label : `${variation.name}="${opt}"`;
                        const injected = isRich ? opt.injectedProps : { [variation.name]: opt };
                        return (
                          <div key={j} className="p-4 border border-white/[0.05] bg-white/[0.02] rounded-xl flex flex-col gap-2">
                            <span className="text-xs text-[#3be8ff]/70 font-mono">{label}</span>
                            <div className="flex-1 flex items-center justify-center min-h-[80px]">
                              <LiveComponentPreview
                                code={component.code}
                                injectedProps={injected}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-white/40 text-sm">
                  No variations available for this component.
                </div>
              )}
            </motion.div>
          )}

          {activeTab === "code" && (
            <motion.div key="code" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <CodeBlock code={component.code} lang="jsx" />
            </motion.div>
          )}

          {activeTab === "guide" && (
            <motion.div
              key="guide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-5"
            >
              {component.props?.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-white/50 mb-3 flex items-center gap-2">
                    <TbBox size={13} /> Props
                  </p>
                  <div className="rounded-xl overflow-hidden border border-white/[0.06]">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="border-b border-white/[0.05] bg-white/[0.02]">
                          <th className="text-left px-4 py-2.5 text-white/35 font-medium">Name</th>
                          <th className="text-left px-4 py-2.5 text-white/35 font-medium">Type</th>
                        </tr>
                      </thead>
                      <tbody>
                        {component.props.map((p, i) => (
                          <tr key={i} className="border-b border-white/[0.04] last:border-0">
                            <td className="px-4 py-2.5 font-mono text-[#3be8ff]/70">{p}</td>
                            <td className="px-4 py-2.5 text-white/30">any</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div>
                <p className="text-xs font-semibold text-white/50 mb-3 flex items-center gap-2">
                  <TbBrandNpm size={13} /> Install
                </p>
                <CodeBlock code={`npm install @adityagupta1112004/vector-ui-lib`} lang="bash" />
              </div>

              <div>
                <p className="text-xs font-semibold text-white/50 mb-3 flex items-center gap-2">
                  <TbCode size={13} /> Import
                </p>
                <CodeBlock code={importCode} lang="jsx" />
              </div>

              <div>
                <p className="text-xs font-semibold text-white/50 mb-3 flex items-center gap-2">
                  <HiSparkles size={13} /> Usage in App.jsx
                </p>
                <CodeBlock code={usageCode} lang="jsx" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ── Sidebar content (shared between desktop & mobile drawer) ──
function SidebarContent({ publicComponents, selected, onSelect, search, setSearch }) {
  return (
    <>
      {/* Search */}
      <div className="px-3 py-3 border-b border-white/[0.05]">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <TbSearch size={13} className="text-white/25 shrink-0" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="bg-transparent text-xs text-white/70 placeholder-white/20 outline-none w-full"
          />
        </div>
      </div>

      {/* Label */}
      <div className="px-4 pt-3 pb-1.5">
        <p className="text-[9px] font-bold tracking-[2.5px] uppercase text-white/20">
          Public · {publicComponents.length}
        </p>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto py-1 px-2">
        {publicComponents.length === 0 ? (
          <p className="text-white/20 text-xs text-center py-8 px-3">No public components yet</p>
        ) : (
          publicComponents.map((c) => (
            <button
              key={c._id}
              onClick={() => onSelect(c)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-all cursor-pointer border text-left mb-0.5"
              style={{
                background: selected?._id === c._id ? "rgba(59,232,255,0.07)" : "transparent",
                borderColor: selected?._id === c._id ? "rgba(59,232,255,0.18)" : "transparent",
                color: selected?._id === c._id ? "#3be8ff" : "rgba(255,255,255,0.5)",
              }}
            >
              <span className="truncate font-medium text-xs">{c.name}</span>
              {selected?._id === c._id && <TbChevronRight size={13} className="shrink-0 ml-1" />}
            </button>
          ))
        )}
      </div>
    </>
  );
}

// ── MAIN PAGE ──
export default function ComponentsPage() {
  const { allcomponents } = useSelector((s: any) => s.user);
  const navigate = useNavigate();

  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Close drawer on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 640) setDrawerOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  const publicComponents = (allcomponents || [])
    .filter((c) => c.visibility === "public")
    .filter((c) => c.name?.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a.name?.localeCompare(b.name));

  const handleSelect = (c) => {
    setSelected(c);
    setDrawerOpen(false); // close drawer on mobile after selecting
  };

  return (
    <div
      className="min-h-screen bg-[#030b0d] text-white flex flex-col overflow-hidden"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');`}</style>

      {/* ── NAVBAR ── */}
      <nav className="sticky top-0 z-40 flex items-center justify-between px-4 sm:px-8 py-3.5 sm:py-4 border-b border-white/[0.05] bg-[#030b0d]/90 backdrop-blur-md shrink-0">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 sm:gap-2.5 bg-transparent border-none cursor-pointer"
        >
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-br from-[#3be8ff] to-[#0ab5d4] flex items-center justify-center shadow-[0_0_14px_rgba(59,232,255,0.35)]">
            <SiValorant size={13} color="#051c20" />
          </div>
          <span
            className="text-sm sm:text-base font-bold text-white"
            style={{ fontFamily: "'Syne',sans-serif" }}
          >
            VectorUI
          </span>
        </button>

        <div className="flex items-center gap-2">
          {/* Desktop label */}
          <div className="hidden sm:flex items-center gap-2 text-xs text-white/30">
            <TbLayoutSidebarLeftExpand size={14} />
            <span>Component Explorer</span>
          </div>

          {/* Mobile hamburger — opens sidebar drawer */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="sm:hidden flex items-center justify-center w-8 h-8 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white/50 hover:text-white/80 transition-colors cursor-pointer"
          >
            <TbMenu2 size={16} />
          </button>
        </div>
      </nav>

      {/* ── BODY ── */}
      <div className="flex flex-1 overflow-hidden" style={{ height: "calc(100vh - 57px)" }}>

        {/* ── DESKTOP SIDEBAR (hidden on mobile) ── */}
        <aside className="hidden sm:flex w-52 md:w-56 shrink-0 flex-col border-r border-white/[0.06] bg-[#040e11] overflow-hidden">
          <SidebarContent
            publicComponents={publicComponents}
            selected={selected}
            onSelect={handleSelect}
            search={search}
            setSearch={setSearch}
          />
        </aside>

        {/* ── MOBILE DRAWER OVERLAY ── */}
        <AnimatePresence>
          {drawerOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                key="backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setDrawerOpen(false)}
                className="sm:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              />

              {/* Drawer panel */}
              <motion.div
                key="drawer"
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 32 }}
                className="sm:hidden fixed top-0 left-0 z-50 h-full w-72 flex flex-col bg-[#040e11] border-r border-white/[0.08]"
              >
                {/* Drawer header */}
                <div className="flex items-center justify-between px-4 py-4 border-b border-white/[0.06]">
                  <span className="text-xs font-bold text-white/40 tracking-widest uppercase">
                    Components
                  </span>
                  <button
                    onClick={() => setDrawerOpen(false)}
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-white/40 hover:text-white/70 hover:bg-white/[0.06] transition-colors cursor-pointer bg-transparent border-none"
                  >
                    <TbX size={14} />
                  </button>
                </div>

                <SidebarContent
                  publicComponents={publicComponents}
                  selected={selected}
                  onSelect={handleSelect}
                  search={search}
                  setSearch={setSearch}
                />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* ── MAIN CONTENT ── */}
        <main className="flex-1 overflow-hidden bg-[#030b0d] min-w-0">
          {selected ? (
            <DetailPanel
              component={selected}
              onBack={() => setSelected(null)}
            />
          ) : (
            <GuidePanel />
          )}
        </main>
      </div>
    </div>
  );
}