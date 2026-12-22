"use client";

import React, { useState, useEffect, useCallback } from "react";
import { RotateCw, Printer, ArrowLeft } from "lucide-react";

const REDIRECT_URL = "https://www.linkedin.com/in/jigar-prajapati-857606290";

const SecurityWrapper = ({ children }) => {
  const [contextMenu, setContextMenu] = useState({
    show: false,
    x: 0,
    y: 0,
  });

  const handleSecurityLogout = useCallback(() => {
    try {
      sessionStorage.clear();
      window.history.pushState(null, "", window.location.href);
      window.location.replace(REDIRECT_URL);
    } catch {
      window.location.href = REDIRECT_URL;
    }
  }, []);

  useEffect(() => {
    const hostname = window.location.hostname;
    const isLocalhost =
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      /^192\.168\.\d+\.\d+$/.test(hostname);

    // Local/LAN development me DevTools & right-click chalu rakho
    if (isLocalhost) return;

    const handleKeyDown = (e) => {
      const key = e.key.toUpperCase();
      if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && ["I", "J", "C"].includes(key)) ||
        (e.ctrlKey && ["U", "P"].includes(key))
      ) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    const secureSystem = () => {
      const threshold = 160;
      const widthDiff = window.outerWidth - window.innerWidth > threshold;
      const heightDiff = window.outerHeight - window.innerHeight > threshold;

      if (widthDiff || heightDiff) {
        handleSecurityLogout();
        return;
      }

      const start = performance.now();
      // eslint-disable-next-line no-new-func
      new Function("debugger")();
      const elapsed = performance.now() - start;

      if (elapsed > 60) {
        handleSecurityLogout();
      }
    };

    const handleContextMenu = (e) => {
      e.preventDefault();
      const menuWidth = 224;
      const menuHeight = 165;
      const safeX = Math.min(e.clientX, window.innerWidth - menuWidth - 12);
      const safeY = Math.min(e.clientY, window.innerHeight - menuHeight - 12);
      setContextMenu({
        show: true,
        x: Math.max(12, safeX),
        y: Math.max(12, safeY),
      });
    };

    const handleGlobalClick = () => {
      setContextMenu((prev) => (prev.show ? { ...prev, show: false } : prev));
    };

    const intervalId = setInterval(secureSystem, 400);
    window.addEventListener("resize", secureSystem);
    window.addEventListener("keydown", handleKeyDown, true);
    window.addEventListener("contextmenu", handleContextMenu);
    window.addEventListener("click", handleGlobalClick);

    return () => {
      clearInterval(intervalId);
      window.removeEventListener("resize", secureSystem);
      window.removeEventListener("keydown", handleKeyDown, true);
      window.removeEventListener("contextmenu", handleContextMenu);
      window.removeEventListener("click", handleGlobalClick);
    };
  }, [handleSecurityLogout]);

  return (
    <div className="relative min-h-screen flex flex-col w-full">
      {contextMenu.show && (
        <div
          className="fixed bg-slate-900/95 backdrop-blur-xl text-slate-200 border border-slate-700/60 rounded-2xl shadow-2xl py-2 w-56 z-50 text-sm font-medium select-none overflow-hidden"
          style={{ top: `${contextMenu.y}px`, left: `${contextMenu.x}px` }}
        >
          <button
            type="button"
            className="w-full text-left px-4 py-2.5 hover:bg-white/5 hover:text-cyan-400 flex items-center gap-3 transition-colors group"
            onClick={() => window.location.reload()}
          >
            <RotateCw
              size={15}
              className="text-slate-400 group-hover:text-cyan-400 group-hover:rotate-180 transition-all duration-500"
            />
            <span>Refresh Page</span>
          </button>

          <button
            type="button"
            className="w-full text-left px-4 py-2.5 hover:bg-white/5 hover:text-emerald-400 flex items-center gap-3 transition-colors group"
            onClick={() => window.print()}
          >
            <Printer
              size={15}
              className="text-slate-400 group-hover:text-emerald-400 transition-colors"
            />
            <span>Print Page</span>
          </button>

          <button
            type="button"
            className="w-full text-left px-4 py-2.5 hover:bg-white/5 hover:text-indigo-400 flex items-center gap-3 transition-colors group"
            onClick={() => window.history.back()}
          >
            <ArrowLeft
              size={15}
              className="text-slate-400 group-hover:text-indigo-400 transition-colors"
            />
            <span>Go Back</span>
          </button>

          <div className="h-px bg-slate-800 my-1.5 mx-3" />

          <div className="px-4 py-1.5 text-[10px] uppercase tracking-widest font-bold text-slate-500 flex items-center justify-between">
            <span>© JIGAR PRAJAPATI</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col">{children}</div>
    </div>
  );
};

export default SecurityWrapper;