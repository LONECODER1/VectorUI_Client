import React, { useState, useEffect, useRef, useCallback, forwardRef } from "react";
import { LiveProvider, LivePreview, LiveError } from "react-live";
import { motion } from "motion/react";
import { FiRefreshCw } from "react-icons/fi";
import { Loader2 } from "lucide-react";

interface Props {
  code: string;
  injectedProps?: Record<string, any>;
}

export default function LiveComponentPreview({ code, injectedProps = {} }: Props) {
  const [refreshKey, setRefreshKey] = useState(0);

  const refreshPreview = () => {
    setRefreshKey((prev) => prev + 1);
  };

  // ─── Match exported component name ──────────────────────
  // Match exported const or default function/class before sanitizing
  const safeCode = code || "";
  const exportMatch = safeCode.match(/export\s+const\s+([A-Z]\w+)/) || 
                      safeCode.match(/export\s+default\s+(?:function\s+|class\s+)?([A-Z]\w+)/) ||
                      safeCode.match(/const\s+([A-Z]\w+)\s*=\s*forwardRef/) ||
                      safeCode.match(/const\s+([A-Z]\w+)/);
  const componentName = exportMatch ? exportMatch[1] : null;

  // ─── Sanitize Code ─────────────────────────────────────
  let sanitized = safeCode
    .replace(/import\s+.*?from\s+["'].*?["'];?/g, "")
    .replace(/import\s+["'].*?["'];?/g, "")
    .replace(/export\s+/g, "");

  sanitized = sanitized
    .replace(/position\s*:\s*["']fixed["']/g, 'position: "absolute"')
    .replace(/position\s*:\s*`fixed`/g, 'position: "absolute"')
    .replace(/\bfixed\b/g, "absolute");

  const propsString = Object.entries(injectedProps || {})
    .map(([key, value]) => {
      if (typeof value === 'boolean') {
        return value ? `${key}` : `${key}={false}`;
      } else if (typeof value === 'number') {
        return `${key}={${value}}`;
      }
      return `${key}="${value}"`;
    })
    .join(" ");

  const wrappedCode = componentName
    ? `${sanitized}\n\nrender(<${componentName} ${propsString} />)`
    : sanitized;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "100%",
      }}
    >
      {/* 🔄 Refresh Button */}
      <motion.button
        onClick={refreshPreview}
        whileTap={{ scale: 0.9, rotate: 90 }}
        transition={{ type: "spring", stiffness: 300 }}
        style={{
          position: "absolute",
          right: "8px",
          top: "8px",
          background: "#1e293b",
          border: "none",
          color: "#94a3b8",
          padding: "6px",
          borderRadius: "8px",
          cursor: "pointer",
          zIndex: 10,
        }}
      >
        <FiRefreshCw size={16} />
      </motion.button>

      <LiveProvider
        key={refreshKey}
        code={wrappedCode}
        scope={{ React, useState, useEffect, useRef, useCallback, forwardRef, Loader2 }}
        noInline
      >
        {/* 🔥 MAIN CONTAINER */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            width: "100%",
            minHeight: "300px",

            // 🔥 Responsive max width
            maxWidth: "100%",

            border: "1px solid #1e293b",
            borderRadius: "12px",
            background: "#020617",

            position: "relative",
            overflow: "hidden",

            // 🔥 Responsive padding
            padding: "clamp(10px, 2vw, 20px)",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",

              // 🔥 Prevent overflow breaking layout
              overflow: "auto",
            }}
          >
            <LivePreview />
          </div>
        </motion.div>

        {/* ❌ Errors */}
        <LiveError
          style={{
            marginTop: "10px",
            padding: "10px",
            background: "#450a0a",
            color: "#f87171",
            borderRadius: "6px",
            fontSize: "clamp(12px, 1.5vw, 14px)",
            overflowX: "auto",
          }}
        />

        {/* ⚠️ No Component */}
        {!componentName && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              marginTop: "10px",
              padding: "10px",
              background: "#1e293b",
              borderRadius: "6px",
              color: "#94a3b8",
              fontSize: "clamp(12px, 1.5vw, 14px)",
            }}
          >
            Preview is not available. Copy the code and paste it into your project.
          </motion.div>
        )}
      </LiveProvider>
    </div>
  );
}