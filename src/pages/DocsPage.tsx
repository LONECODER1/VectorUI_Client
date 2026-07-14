import React, { useState } from "react";
import { motion } from "motion/react";
import { FiCopy, FiCheck, FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const CodeBlock = ({ code, lang }) => {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="relative group rounded-xl overflow-hidden border border-white/10 bg-[#0b0b14] mb-4">
      <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/5">
        <span className="text-[10px] uppercase tracking-wider text-white/40 font-mono">{lang}</span>
        <button onClick={copy} className="text-white/40 hover:text-white transition-colors">
          {copied ? <FiCheck size={14} className="text-green-400" /> : <FiCopy size={14} />}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-xs text-[#aaff80] font-mono leading-relaxed">
        {code}
      </pre>
    </div>
  );
};

export default function DocsPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen text-white relative flex flex-col items-center py-20 px-4" style={{ background: "linear-gradient(135deg, #0a0a1a 0%, #0d0d28 60%, #0a1628 100%)" }}>
      <button 
        onClick={() => navigate(-1)}
        className="absolute top-8 left-8 flex items-center gap-2 text-white/50 hover:text-white transition-colors cursor-pointer"
      >
        <FiArrowLeft /> Back
      </button>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl text-left space-y-6"
      >
        <h1 className="text-4xl font-bold mb-8">VectorUI Documentation</h1>
        
        <div className="space-y-4">
          <p className="text-[10px] font-bold tracking-[3px] uppercase text-[#3be8ff]/50 mb-4">
            Quick Start Guide
          </p>

          <div>
            <p className="text-sm text-white/60 mb-2 flex items-center gap-1.5">
              <span className="text-[#3be8ff]/60 font-bold">01</span> Install the package
            </p>
            <CodeBlock code={`npm install @adityagupta1112004/vector-ui-lib`} lang="bash" />
          </div>

          <div>
            <p className="text-sm text-white/60 mb-2 flex items-center gap-1.5">
              <span className="text-[#3be8ff]/60 font-bold">02</span> Import your component
            </p>
            <CodeBlock code={`import { ComponentName } from "@adityagupta1112004/vector-ui-lib";`} lang="jsx" />
          </div>

          <div>
            <p className="text-sm text-white/60 mb-2 flex items-center gap-1.5">
              <span className="text-[#3be8ff]/60 font-bold">03</span> Use in your App.jsx
            </p>
            <CodeBlock
              code={`import { UserAvatar, PricingCard } from "@adityagupta1112004/vector-ui-lib";\n\nexport default function App() {\n  return (\n    <div>\n      <UserAvatar src="/user.png" />\n      <PricingCard title="Pro" price={99} />\n    </div>\n  );\n}`}
              lang="jsx"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
