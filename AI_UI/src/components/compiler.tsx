"use client";

import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { Loader2, Play, Square, Trash2, Terminal, Maximize2, Minimize2, Code2, Settings, Keyboard } from "lucide-react";
import { useSearchParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import { useTheme } from 'next-themes';


const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });
import { Bundler } from '@/lib/bundler';
import { ClientCodeEditor } from './client-code-editor';
import * as pythonExecutor from '@/lib/executors/pythonExecutor';
import * as javascriptExecutor from '@/lib/executors/javascriptExecutor';
import * as cExecutor from '@/lib/executors/cExecutor';
import * as rustExecutor from '@/lib/executors/rustExecutor';
import * as javaExecutor from '@/lib/executors/javaExecutor';


const LANGUAGES = [
  { id: 'c', name: 'C', extension: '.c', defaultCode: '#include <stdio.h>\n\nint main() {\n    printf("Hello, World!\\n");\n    return 0;\n}' },
  { id: 'cpp', name: 'C++', extension: '.cpp', defaultCode: '#include <cstdio>\n\nint main() {\n    std::printf("Hello, World!\\n");\n    return 0;\n}' },
  { id: 'javascript', name: 'JavaScript', extension: '.js', defaultCode: 'console.log("Hello, World!");' },
  { id: 'python', name: 'Python', extension: '.py', defaultCode: 'print("Hello, World!")' },
  { id: 'java', name: 'Java', extension: '.java', defaultCode: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}' },
];


const EXECUTORS: Record<string, any> = {
  javascript: javascriptExecutor,
  python: pythonExecutor,
  c: cExecutor,
  cpp: cExecutor,
  java: javaExecutor,
  rust: rustExecutor,
};


export function Compiler() {

  const isMounted = useRef(false);
  const shouldIgnoreLanguageChange = useRef(false);


  const [selectedLanguage, setSelectedLanguage] = useState(LANGUAGES[2]);
  const initialLanguageRef = useRef(LANGUAGES[2]);
  const [code, setCode] = useState(LANGUAGES[2].defaultCode);

  type ConsoleSegmentKind = 'stdout' | 'stderr' | 'stdin' | 'system' | 'error' | 'exitOk' | 'exitFail';
  type ConsoleSegment = { kind: ConsoleSegmentKind; text: string };
  type ConsoleLine =
    | { kind: 'text'; segments: ConsoleSegment[] }
    | { kind: 'image'; src: string }
    | { kind: 'plotly'; data: string };

  const appendStreamChunk = (
    prev: ConsoleLine[],
    kind: ConsoleSegmentKind,
    rawChunk: string
  ): ConsoleLine[] => {
    const chunk = String(rawChunk ?? '').replace(/\r\n/g, '\n');
    if (!chunk) return prev;

    const next = prev.slice();
    const ensureTrailingTextLine = (): { kind: 'text'; segments: ConsoleSegment[] } => {
      const last = next[next.length - 1];
      if (last && last.kind === 'text') {
        const cloned: { kind: 'text'; segments: ConsoleSegment[] } = {
          kind: 'text',
          segments: last.segments.slice(),
        };
        next[next.length - 1] = cloned;
        return cloned;
      }
      const created: { kind: 'text'; segments: ConsoleSegment[] } = { kind: 'text', segments: [] };
      next.push(created);
      return created;
    };

    const parts = chunk.split('\n');
    for (let i = 0; i < parts.length; i++) {
      if (i > 0) {
        next.push({ kind: 'text', segments: [] });
      }
      const text = parts[i];
      if (text.length === 0) continue;
      const line = ensureTrailingTextLine();
      const lastSeg = line.segments[line.segments.length - 1];
      if (lastSeg && lastSeg.kind === kind) {
        line.segments[line.segments.length - 1] = { kind, text: lastSeg.text + text };
      } else {
        line.segments.push({ kind, text });
      }
    }
    return next;
  };

  const makeTextLine = (kind: ConsoleSegmentKind, text: string): ConsoleLine => ({
    kind: 'text',
    segments: text ? [{ kind, text }] : [],
  });

  const [consoleOutput, setConsoleOutput] = useState<ConsoleLine[]>([]);

  const [userInput, setUserInput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isCompiling, setIsCompiling] = useState(false);
  const [runStatus, setRunStatus] = useState('');
  const [isWaitingForInput, setIsWaitingForInput] = useState(false);
  const [liveInputValue, setLiveInputValue] = useState('');
  const liveInputRef = useRef<HTMLInputElement>(null);
  const pendingInputResolveRef = useRef<((value: string | null) => void) | null>(null);
  const [cursorPosition, setCursorPosition] = useState({ line: 1, column: 1 });
  const [stdInput, setStdInput] = useState('');
  const [activeTab, setActiveTab] = useState<'console' | 'input'>('console');
  const consoleRef = useRef<HTMLDivElement>(null);
  const bundlerRef = useRef<Bundler | null>(null);
  const [pythonBooting, setPythonBooting] = useState(false);
  const [pythonLoadingProgress, setPythonLoadingProgress] = useState({ stage: '', progress: 0 });
  const [javaBooting, setJavaBooting] = useState(false);
  const [javaLoadingProgress, setJavaLoadingProgress] = useState({ stage: '', progress: 0 });

  const searchParams = useSearchParams();
  const { resolvedTheme } = useTheme();
  const isLightMode = resolvedTheme === 'light';


  useEffect(() => {
    isMounted.current = true;


    const pendingCode = localStorage.getItem('compiler_pending_code');
    const pendingLanguage = localStorage.getItem('compiler_pending_language');









    let initialLanguage = initialLanguageRef.current;
    let initialCode = initialLanguage.defaultCode;

    if (pendingLanguage) {
      const foundLang = LANGUAGES.find(l => l.id === pendingLanguage || l.name.toLowerCase() === pendingLanguage.toLowerCase());
      if (foundLang) {
        initialLanguage = foundLang;
        setSelectedLanguage(foundLang);
        initialCode = foundLang.defaultCode;
        shouldIgnoreLanguageChange.current = true;
      }
    }

    if (pendingCode) {
      initialCode = pendingCode;
      setCode(initialCode);
    } else {
      setCode(initialCode);
    }

    bundlerRef.current = new Bundler({
      [`/main${initialLanguage.extension}`]: initialCode
    });



    (async () => {
      try {
        if (initialLanguage.id === 'python') {
          setPythonBooting(true);
          pythonExecutor.setProgressCallback((stage: string, progress: number) => {
            if (isMounted.current) setPythonLoadingProgress({ stage, progress });
          });
          try { await pythonExecutor.init(); } catch (e) { console.warn('[Compiler] Python init failed:', e); }
          finally { if (isMounted.current) setPythonBooting(false); }
        } else if (initialLanguage.id === 'c' || initialLanguage.id === 'cpp') {
          try { await cExecutor.init(); } catch (e) { console.warn('[Compiler] C/C++ init failed:', e); }
        } else if (initialLanguage.id === 'java') {
          setJavaBooting(true);
          javaExecutor.setProgressCallback((stage: string, progress: number) => {
            if (isMounted.current) setJavaLoadingProgress({ stage, progress });
          });
          try { await javaExecutor.init(); } catch (e) { console.warn('[Compiler] Java init failed:', e); }
          finally { if (isMounted.current) setJavaBooting(false); }
        }



      } catch (e) {
        console.warn('[Compiler] Executor init failed:', e);
      }
    })();

    return () => {
      isMounted.current = false;
    };
  }, []);


  useEffect(() => {
    if (isMounted.current && bundlerRef.current) {

      if (shouldIgnoreLanguageChange.current) {
        shouldIgnoreLanguageChange.current = false;
        return;
      }





      const pendingCode = localStorage.getItem('compiler_pending_code');
      const pendingLanguage = localStorage.getItem('compiler_pending_language');


      if (pendingLanguage && pendingCode &&
        (selectedLanguage.id === pendingLanguage || selectedLanguage.name.toLowerCase() === pendingLanguage.toLowerCase())) {










        if (code === pendingCode) {
          bundlerRef.current.setFiles({
            [`/main${selectedLanguage.extension}`]: code
          });
          return;
        }
      }





















      if (pendingLanguage && pendingCode &&
        (selectedLanguage.id === pendingLanguage || selectedLanguage.name.toLowerCase() === pendingLanguage.toLowerCase()) &&
        code === pendingCode) {

        bundlerRef.current.setFiles({
          [`/main${selectedLanguage.extension}`]: code
        });
        return;
      }

      setCode(selectedLanguage.defaultCode);
      bundlerRef.current.setFiles({
        [`/main${selectedLanguage.extension}`]: selectedLanguage.defaultCode
      });
    }

    if (selectedLanguage.id === 'python' && !pythonExecutor.isReady()) {
      setPythonBooting(true);
      pythonExecutor.setProgressCallback((stage: string, progress: number) => {
        if (isMounted.current) {
          setPythonLoadingProgress({ stage, progress });
          if (progress >= 100) setPythonBooting(false);
        }
      });
      pythonExecutor.init()
        .catch((e) => console.warn('[Compiler] Python init failed:', e))
        .finally(() => {
          if (isMounted.current) setPythonBooting(false);
        });
    }

    if (selectedLanguage.id === 'java' && !javaExecutor.isReady()) {
      setJavaBooting(true);
      javaExecutor.setProgressCallback((stage: string, progress: number) => {
        if (isMounted.current) {
          setJavaLoadingProgress({ stage, progress });
          if (progress >= 100) setJavaBooting(false);
        }
      });
      javaExecutor.init()
        .catch((e) => console.warn('[Compiler] Java init failed:', e))
        .finally(() => {
          if (isMounted.current) setJavaBooting(false);
        });
    }

  }, [selectedLanguage]);

  useEffect(() => {
    if (consoleRef.current) {
      consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
    }
  }, [consoleOutput, isWaitingForInput]);

  useEffect(() => {
    if (isWaitingForInput && activeTab === 'console') {
      requestAnimationFrame(() => liveInputRef.current?.focus());
    }
  }, [isWaitingForInput, activeTab]);

  const requestInteractiveInput = (promptText = ''): Promise<string | null> => {
    if (promptText) {
      setConsoleOutput((prev) => appendStreamChunk(prev, 'stdout', promptText));
    }
    setActiveTab('console');
    setLiveInputValue('');
    setIsWaitingForInput(true);
    return new Promise((resolve) => {
      pendingInputResolveRef.current = resolve;
    });
  };

  const submitLiveInput = (eof = false) => {
    const resolve = pendingInputResolveRef.current;
    if (!resolve) return;
    pendingInputResolveRef.current = null;
    const value = liveInputValue;
    setLiveInputValue('');
    setIsWaitingForInput(false);
    if (eof) {
      setConsoleOutput((prev) => appendStreamChunk(prev, 'system', '^D\n'));
      resolve(null);
    } else {
      setConsoleOutput((prev) => appendStreamChunk(prev, 'stdin', `${value}\n`));
      resolve(value);
    }
  };

  const handleLiveInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submitLiveInput(false);
    } else if (e.ctrlKey && e.key.toLowerCase() === 'd') {
      e.preventDefault();
      submitLiveInput(true);
    }
  };


  const runCode = async () => {
    if (!bundlerRef.current) return;

    if (pendingInputResolveRef.current) {
      const stale = pendingInputResolveRef.current;
      pendingInputResolveRef.current = null;
      stale(null);
    }
    setIsWaitingForInput(false);
    setLiveInputValue('');
    setIsRunning(true);
    setIsCompiling(selectedLanguage.id === 'java' || selectedLanguage.id === 'c' || selectedLanguage.id === 'cpp');
    setRunStatus('');
    setConsoleOutput([]);

    try {
      setActiveTab('console'); // switch to console when running

      const executor = EXECUTORS[selectedLanguage.id];
      if (!executor || typeof executor.execute !== 'function') {
        setConsoleOutput([makeTextLine('error', `Error: No executor available for ${selectedLanguage.name}`)]);
        return;
      }

      if (selectedLanguage.id === 'java' || selectedLanguage.id === 'python') {
        const isJava = selectedLanguage.id === 'java';
        if (isJava) {
          javaExecutor.setProgressCallback((stage: string, progress: number) => {
            if (isMounted.current) {
              setJavaLoadingProgress({ stage, progress });
              if (!javaExecutor.isReady()) setRunStatus(stage);
            }
          });
        } else {
          pythonExecutor.setProgressCallback((stage: string, progress: number) => {
            if (isMounted.current) {
              setPythonLoadingProgress({ stage, progress });
              if (!pythonExecutor.isReady()) setRunStatus(stage);
            }
          });
        }

        const result = await executor.execute(
          code,
          stdInput,
          requestInteractiveInput,
          selectedLanguage.id,
          {
            onStdout: (chunk: string) => {
              setConsoleOutput((prev) => appendStreamChunk(prev, 'stdout', chunk));
            },
            onStderr: (chunk: string) => {
              setConsoleOutput((prev) => appendStreamChunk(prev, 'stderr', chunk));
            },
            onStatus: (stage: string) => {
              setRunStatus(stage);
              setIsCompiling(isJava && stage.toLowerCase().includes('compil'));
            },
          }
        );

        if (result?.cancelled) {
          return;
        }

        const media: ConsoleLine[] = [];
        if (result?.plots && result.plots.length > 0) {
          result.plots.forEach((p: string) =>
            media.push({ kind: 'image', src: `data:image/png;base64,${p}` })
          );
        }
        if (result?.plotly && result.plotly.length > 0) {
          result.plotly.forEach((json: string) => media.push({ kind: 'plotly', data: json }));
        }

        const exitCode = typeof result?.exitCode === 'number' ? result.exitCode : (result?.error ? 1 : 0);
        setConsoleOutput((prev) => {
          const last = prev[prev.length - 1];
          const withBreak =
            last && last.kind === 'text' && last.segments.length > 0
              ? appendStreamChunk(prev, 'system', '\n')
              : prev;
          return [
            ...withBreak,
            ...media,
            makeTextLine(
              exitCode === 0 ? 'exitOk' : 'exitFail',
              `...Program finished with exit code ${exitCode}`
            ),
          ];
        });
        return;
      }

      setIsCompiling(false);
      if (selectedLanguage.id === 'c' || selectedLanguage.id === 'cpp') {
        setConsoleOutput([makeTextLine('system', '[C/C++] Compiling and executing...')]);
      }

      const result = await executor.execute(
        code,
        stdInput,
        undefined,
        selectedLanguage.id
      );

      const out = (result.output ?? '').toString();
      const err = (result.error ?? '').toString();

      if (err.trim().length > 0) {
        const errLines = err.split('\n').filter((l: string) => l !== '');
        setConsoleOutput((prev) => [
          ...prev,
          ...errLines.map((l: string) => makeTextLine('error', `Error: ${l}`)),
          makeTextLine('exitFail', 'Program exited with code 1'),
        ]);
      } else {
        const additions: ConsoleLine[] = [];
        if (out.trim().length > 0) {
          out.split('\n').forEach((l: string) => additions.push(makeTextLine('stdout', l)));
        } else if (!result.plots || result.plots.length === 0) {
          additions.push(makeTextLine('system', '[No output]'));
        }

        if (result.plots && result.plots.length > 0) {
          result.plots.forEach((p: string) =>
            additions.push({ kind: 'image', src: `data:image/png;base64,${p}` })
          );
        }

        if (result.plotly && result.plotly.length > 0) {
          result.plotly.forEach((json: string) => additions.push({ kind: 'plotly', data: json }));
        }

        additions.push(makeTextLine('exitOk', 'Program exited with code 0'));
        setConsoleOutput((prev) => [...prev, ...additions]);
      }
    } catch (error) {
      setConsoleOutput((prev) => [...prev, makeTextLine('error', `Error: ${String(error)}`)]);
    } finally {
      const pending = pendingInputResolveRef.current as ((value: string | null) => void) | null;
      if (pending) {
        pendingInputResolveRef.current = null;
        pending(null);
      }
      setIsWaitingForInput(false);
      setLiveInputValue('');
      setIsCompiling(false);
      setRunStatus('');
      setIsRunning(false);
    }
  };


  const stopExecution = async () => {
    try {
      if (pendingInputResolveRef.current) {
        const pending = pendingInputResolveRef.current;
        pendingInputResolveRef.current = null;
        pending(null);
      }
      setIsWaitingForInput(false);
      setLiveInputValue('');
      const ex = EXECUTORS[selectedLanguage.id];
      if (ex && typeof ex.cancel === 'function') {
        await ex.cancel();
      }
    } catch (e) {

    } finally {
      setIsRunning(false);
      setIsCompiling(false);
      setRunStatus('');
      setConsoleOutput((prev) => {
        const last = prev[prev.length - 1];
        const withBreak =
          last && last.kind === 'text' && last.segments.length > 0
            ? appendStreamChunk(prev, 'system', '\n')
            : prev;
        return [...withBreak, makeTextLine('system', 'Program stopped by user')];
      });
    }
  };


  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const langId = e.target.value;
    const language = LANGUAGES.find(lang => lang.id === langId) || LANGUAGES[0];
    setSelectedLanguage(language);
  };


  const getLanguageFromExtension = (extension: string): string => {
    switch (extension) {
      case '.js': return 'js';
      case '.cpp': case '.c': return 'cpp';
      case '.py': return 'python';
      case '.java': return 'java';
      default: return 'js';
    }
  };




  return (
    <div className={cn("flex flex-col h-screen", isLightMode ? "bg-white text-black" : "bg-[#1e1e1e] text-white")}>
      { }
      <div className={cn("relative flex items-center px-4 py-2 border-b", isLightMode ? "bg-gray-100 border-gray-200" : "bg-[#252526] border-[#3c3c3c]")}>
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium">Online Compiler</span>
          <select
            value={selectedLanguage.id}
            onChange={handleLanguageChange}
            className={cn("text-sm rounded px-2 py-1 border focus:outline-none focus:ring-1 focus:ring-blue-500", isLightMode ? "bg-white text-black border-gray-300" : "bg-[#333333] text-white border-[#3c3c3c]")}
          >
            {LANGUAGES.map(lang => (
              <option key={lang.id} value={lang.id}>{lang.name}</option>
            ))}
          </select>
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center space-x-2">
          <button
            className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded hover:bg-green-700 disabled:opacity-50 flex items-center"
            onClick={runCode}
            disabled={isRunning}
          >
            {isRunning ? (
              <span className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                {runStatus || (isCompiling ? 'Compiling...' : 'Running...')}
              </span>
            ) : 'Run'}
          </button>
          <button
            className="px-3 py-2 text-sm font-medium text-white bg-red-600 rounded hover:bg-red-700 disabled:opacity-50"
            onClick={stopExecution}
            disabled={!isRunning}
          >
            Stop
          </button>
        </div>
      </div>

      { }

      { }
      <div className="flex-1 flex flex-col overflow-hidden">
        { }
        <div className="flex-1 overflow-auto">
          <ClientCodeEditor
            value={code}
            onChange={setCode}
            language={getLanguageFromExtension(selectedLanguage.extension)}
            onCursorPositionChange={(line, column) => setCursorPosition({ line, column })}
          />
        </div>

        { }
        <div className={cn("h-1/3 border-t flex flex-col", isLightMode ? "bg-gray-50 border-gray-200" : "bg-black border-[#3c3c3c]")}>
          <div className={cn("flex items-center justify-between px-0 py-0 border-b", isLightMode ? "bg-gray-100 border-gray-200" : "bg-[#252526] border-[#3c3c3c]")}>
            <div className="flex">
              <button 
                className={cn("px-4 py-2 text-xs font-medium border-b-2", activeTab === 'console' ? "border-blue-500 text-blue-500" : "border-transparent text-gray-500 hover:text-gray-700")}
                onClick={() => setActiveTab('console')}
              >
                Console
              </button>
              <button 
                className={cn("px-4 py-2 text-xs font-medium border-b-2", activeTab === 'input' ? "border-blue-500 text-blue-500" : "border-transparent text-gray-500 hover:text-gray-700")}
                onClick={() => setActiveTab('input')}
              >
                Custom Input
              </button>
            </div>
            <div className="px-4 flex items-center gap-3">
              {isWaitingForInput && activeTab === 'console' && (
                <span className="text-xs text-cyan-400">
                  Waiting for input — press Enter (Ctrl+D for EOF)
                </span>
              )}
              <button
                className={cn("text-xs hover:opacity-80", isLightMode ? "text-gray-600 hover:text-black" : "text-gray-400 hover:text-white")}
                onClick={() => activeTab === 'console' ? setConsoleOutput([]) : setStdInput('')}
              >
                Clear
              </button>
            </div>
          </div>

          {activeTab === 'console' ? (
            <div
              ref={consoleRef}
              className="flex-1 overflow-auto p-2 font-mono text-sm outline-none whitespace-pre-wrap break-words"
              tabIndex={0}
              onClick={() => {
                if (isWaitingForInput) {
                  liveInputRef.current?.focus();
                }
              }}
            >
              {consoleOutput.length > 0 || isWaitingForInput ? (
                <>
                  {consoleOutput.map((line, i) => {
                    const isLastLine = i === consoleOutput.length - 1;
                    if (line.kind === 'image') {
                      return (
                        <div key={i} className="py-2">
                          <img src={line.src} alt="Plot" className="max-w-full h-auto rounded border border-gray-700" />
                        </div>
                      );
                    }

                    if (line.kind === 'plotly') {
                      try {
                        const plotData = JSON.parse(line.data);
                        return (
                          <div key={i} className="py-2 w-full h-[400px] bg-white rounded border border-gray-700 overflow-hidden">
                            <Plot
                              data={plotData.data}
                              layout={{
                                ...plotData.layout,
                                autosize: true,
                                margin: { t: 30, r: 20, l: 40, b: 40 },
                                paper_bgcolor: 'rgba(0,0,0,0)',
                                plot_bgcolor: 'rgba(0,0,0,0)',
                                font: { color: '#fff' }
                              }}
                              config={{ responsive: true }}
                              style={{ width: '100%', height: '100%' }}
                              useResizeHandler={true}
                            />
                          </div>
                        );
                      } catch (e) {
                        return <div key={i} className="text-red-400">Error rendering plot</div>;
                      }
                    }

                    const showInlineInput = isLastLine && isWaitingForInput;
                    return (
                      <div key={i} className="min-h-[1.25rem]">
                        {line.segments.map((seg, j) => {
                          const segClass =
                            seg.kind === 'stderr' || seg.kind === 'error' || seg.kind === 'exitFail'
                              ? 'text-red-500'
                              : seg.kind === 'exitOk'
                              ? 'text-green-500'
                              : seg.kind === 'stdin'
                              ? (isLightMode ? 'text-blue-700' : 'text-cyan-300')
                              : seg.kind === 'system'
                              ? 'text-gray-400'
                              : (isLightMode ? 'text-black' : 'text-white');
                          return (
                            <span key={j} className={segClass}>
                              {seg.text}
                            </span>
                          );
                        })}
                        {showInlineInput && (
                          <input
                            ref={liveInputRef}
                            type="text"
                            value={liveInputValue}
                            onChange={(e) => setLiveInputValue(e.target.value)}
                            onKeyDown={handleLiveInputKeyDown}
                            aria-label="Program standard input"
                            spellCheck={false}
                            autoComplete="off"
                            className={cn(
                              "bg-transparent outline-none border-none p-0 m-0 font-mono text-sm min-w-[4ch] w-auto caret-current inline",
                              isLightMode ? "text-blue-700" : "text-cyan-300"
                            )}
                            style={{ width: `${Math.max(liveInputValue.length + 1, 8)}ch` }}
                          />
                        )}
                        {line.segments.length === 0 && !showInlineInput && '\u00A0'}
                      </div>
                    );
                  })}
                  {isWaitingForInput &&
                    (consoleOutput.length === 0 ||
                      consoleOutput[consoleOutput.length - 1].kind !== 'text') && (
                      <div className="min-h-[1.25rem]">
                        <input
                          ref={liveInputRef}
                          type="text"
                          value={liveInputValue}
                          onChange={(e) => setLiveInputValue(e.target.value)}
                          onKeyDown={handleLiveInputKeyDown}
                          aria-label="Program standard input"
                          spellCheck={false}
                          autoComplete="off"
                          className={cn(
                            "bg-transparent outline-none border-none p-0 m-0 font-mono text-sm caret-current inline",
                            isLightMode ? "text-blue-700" : "text-cyan-300"
                          )}
                          style={{ width: `${Math.max(liveInputValue.length + 1, 8)}ch` }}
                        />
                      </div>
                    )}
                </>
              ) : (
                <div className="text-gray-500 italic">Run your code to see output here</div>
              )}
            </div>
          ) : (
            <textarea
              className={cn("flex-1 p-2 font-mono text-sm resize-none outline-none", isLightMode ? "bg-white text-black" : "bg-[#1e1e1e] text-white")}
              placeholder="Enter custom standard input here...\nExample:\n3\n10 20 30"
              value={stdInput}
              onChange={(e) => setStdInput(e.target.value)}
            />
          )}
        </div>
      </div>

      { }
      <div className="flex items-center justify-between px-4 py-1 bg-[#007acc] text-white text-xs">
        <div className="flex items-center space-x-4">
          <span>{selectedLanguage.name}</span>
          <span>UTF-8</span>
          {selectedLanguage.id === 'java' && (
            <span className="opacity-90 flex items-center gap-1.5">
              {javaBooting ? (
                <>
                  <Loader2 className="w-3 h-3 animate-spin" />
                  {javaLoadingProgress.stage || 'Loading Java 21...'}
                </>
              ) : javaExecutor.isReady() ? (
                'OpenJDK 21 Ready (Local)'
              ) : null}
            </span>
          )}
          {selectedLanguage.id === 'python' && (
            <span className="opacity-90 flex items-center gap-1.5">
              {pythonBooting ? (
                <>
                  <Loader2 className="w-3 h-3 animate-spin" />
                  {pythonLoadingProgress.stage || 'Loading Python...'}
                </>
              ) : pythonExecutor.isReady() ? (
                'Python 3 Ready (Local)'
              ) : null}
            </span>
          )}
        </div>
        <div className="flex items-center space-x-4">
          <span>Ln {cursorPosition.line}, Col {cursorPosition.column}</span>
          <span>Spaces: 2</span>
        </div>
      </div>
    </div>
  );
} 
