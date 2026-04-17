"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Download, Mail, ChevronDown } from "lucide-react";

const GithubIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.4 5.4 0 0 0-1.5-3.8 5.4 5.4 0 0 0-.2-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0C6.2 1.5 5 1.9 5 1.9a5.4 5.4 0 0 0-.2 3.8A5.4 5.4 0 0 0 3 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
  </svg>
);

const LinkedinIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

// Dynamically import react-pdf to avoid SSR issues
const Document = dynamic(
  () => import("react-pdf").then((mod) => mod.Document),
  { ssr: false }
);

const Page = dynamic(
  () => import("react-pdf").then((mod) => mod.Page),
  { ssr: false }
);

export default function Home() {
  const [pdfUrl, setPdfUrl] = useState<string>("");
  const [numPages, setNumPages] = useState<number>(0);
  const [pageWidth, setPageWidth] = useState<number>(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    // Configure PDF.js worker
    import("react-pdf").then((pdfjs) => {
      pdfjs.pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.pdfjs.version}/build/pdf.worker.min.mjs`;
    });

    // Append a timestamp to prevent caching
    setPdfUrl(`/api/pdf?t=${Date.now()}`);

    // Set initial width based on screen size
    const updateWidth = () => {
      const container = document.getElementById("pdf-container");
      if (container) {
        // Adjust for padding and ensure it's not too wide on large screens
        const width = Math.min(container.offsetWidth - 32, 900);
        setPageWidth(width); 
      }
    };

    updateWidth();
    // Add small delay to ensure container is fully rendered
    setTimeout(updateWidth, 100);
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
  }

  // Pre-render loading state identically to client state layout to avoid flash
  if (!isClient) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-slate-950">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-purple-500 mx-auto"></div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-950 font-sans selection:bg-purple-900/50">
      {/* Dynamic Background */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-[150px]" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-slate-950/50 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold tracking-tighter text-white"
          >
            Portfolio<span className="text-purple-500">.</span>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <a href="#" className="text-slate-400 transition-colors hover:text-white">
              <GithubIcon size={20} />
            </a>
            <a href="#" className="text-slate-400 transition-colors hover:text-white">
              <LinkedinIcon size={20} />
            </a>
            <a href="#" className="text-slate-400 transition-colors hover:text-white">
              <Mail size={20} />
            </a>
          </motion.div>
        </div>
      </nav>

      <main className="relative z-10 mx-auto max-w-6xl px-6 pt-32 pb-20">
        {/* Intro Section */}
        <div className="mb-20 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-purple-500"></span>
            </span>
            Available for new opportunities
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6 text-5xl font-extrabold tracking-tight text-white sm:text-7xl"
          >
            Creative Developer & <br /> 
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Problem Solver
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-2xl text-lg text-slate-400"
          >
            I build exceptional and accessible digital experiences for the web. Explore my resume below to learn more about my expertise and background.
          </motion.p>

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5, delay: 0.3 }}
             className="mt-12"
          >
             <ChevronDown className="animate-bounce text-slate-500" size={32} />
          </motion.div>
        </div>

        {/* Resume Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mx-auto flex flex-col items-center"
        >
          <div className="mb-6 flex w-full max-w-4xl items-center justify-between px-2">
            <h2 className="text-2xl font-bold tracking-tight text-white">Interactive Resume</h2>
            <div className="flex gap-3">
              <a 
                href="/api/pdf" 
                download="Resume.pdf"
                className="group flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-white/10 hover:shadow-[0_0_20px_-5px_rgba(168,85,247,0.4)] border border-white/5 hover:border-white/20"
              >
                <Download size={16} className="text-slate-400 group-hover:text-white transition-colors" />
                Download PDF
              </a>
            </div>
          </div>

          <div
            id="pdf-container"
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_40px_-15px_rgba(168,85,247,0.2)] backdrop-blur-md"
          >
            {/* Window Controls Header */}
            <div className="flex items-center gap-2 border-b border-white/10 bg-black/40 px-4 py-3">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
                <div className="h-3 w-3 rounded-full bg-yellow-500/80"></div>
                <div className="h-3 w-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="ml-4 text-xs font-medium text-slate-400">resume.pdf</div>
            </div>

            <div className="h-[800px] overflow-auto p-4 sm:p-8 custom-scrollbar">
              {pdfUrl ? (
                <Document
                  file={pdfUrl}
                  onLoadSuccess={onDocumentLoadSuccess}
                  loading={
                    <div className="flex h-64 flex-col items-center justify-center gap-4">
                      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-purple-500"></div>
                      <p className="animate-pulse text-sm text-slate-400">Loading Document...</p>
                    </div>
                  }
                  error={
                    <div className="flex h-64 items-center justify-center rounded-xl bg-red-500/10 border border-red-500/20">
                      <p className="text-red-400">Failed to load PDF. Please try checking the connection.</p>
                    </div>
                  }
                >
                  {Array.from(new Array(numPages), (el, index) => (
                    <motion.div
                      key={`page_${index + 1}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="mb-8 overflow-hidden rounded-lg shadow-2xl mx-auto ring-1 ring-black/5"
                      style={{ width: pageWidth ? `${pageWidth}px` : 'auto' }}
                    >
                      <Page
                        pageNumber={index + 1}
                        width={pageWidth || undefined}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                        className="bg-white"
                      />
                    </motion.div>
                  ))}
                </Document>
              ) : (
                <div className="flex h-64 items-center justify-center">
                  <p className="text-slate-600">Initializing viewer...</p>
                </div>
              )}
            </div>
          </div>
          
          {numPages > 0 && (
            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-slate-500">
              <span className="rounded-full bg-white/5 px-3 py-1 border border-white/10">
                {numPages} {numPages === 1 ? 'Page' : 'Pages'} total
              </span>
            </div>
          )}
        </motion.div>
      </main>
      
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.02);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(168, 85, 247, 0.3);
        }
      `}} />
    </div>
  );
}

