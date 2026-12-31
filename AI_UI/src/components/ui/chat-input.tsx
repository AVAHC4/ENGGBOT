import React, { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Send, Mic, Paperclip, X, Lightbulb, Square, CornerUpLeft, Globe, Wrench, Loader2, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useChat } from "@/context/chat-context";
import { useLanguage } from "@/context/language-context";
import {
  formatTinyAsrWords,
  isTinyAsrModelLoaded,
  startTinyAsrRecording,
  type TinyAsrActiveRecording,
  type TinyAsrEvent,
  type TinyAsrWord,
} from "@/lib/tinyasr";

interface ChatInputProps {
  onSend: (message: string, attachments?: File[], replyToId?: string) => void;
  placeholder?: string;
  disabled?: boolean;
  thinkingMode?: boolean;
  onToggleThinking?: () => void;
  isAwaitingResponse?: boolean;
  onStopGeneration?: () => void;
  webSearchMode?: boolean;
  onToggleWebSearch?: () => void;
  isPrivateMode?: boolean;
  togglePrivateMode?: () => void;
  engineeringMode?: boolean;
  onToggleEngineering?: () => void;
}

export function ChatInput({
  onSend,
  placeholder = "Type a message...",
  disabled = false,
  thinkingMode = false,
  onToggleThinking,
  isAwaitingResponse = false,
  onStopGeneration,
  webSearchMode = false,
  onToggleWebSearch,
  isPrivateMode = false,
  togglePrivateMode,
  engineeringMode = false,
  onToggleEngineering,

}: ChatInputProps) {
  const { replyToMessage, setReplyToMessage } = useChat();
  const { language } = useLanguage();
  const [message, setMessage] = useState("");
  const [attachments, setAttachments] = useState<File[]>([]);
  const [awaitingResponse, setAwaitingResponse] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [isLoadingModel, setIsLoadingModel] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState<string | null>(null);
  const [voiceProgress, setVoiceProgress] = useState<number | null>(null);
  const [voiceError, setVoiceError] = useState<string | null>(null);

  const tinyAsrRef = useRef<TinyAsrActiveRecording | null>(null);
  const startAbortRef = useRef<AbortController | null>(null);
  const baseMessageRef = useRef("");
  const committedWordsRef = useRef<TinyAsrWord[]>([]);
  const openWordsRef = useRef<TinyAsrWord[]>([]);
  const tailWordsRef = useRef<TinyAsrWord[]>([]);
  const messageRef = useRef(message);

  useEffect(() => {
    messageRef.current = message;
  }, [message]);


  useEffect(() => {
    setAwaitingResponse(isAwaitingResponse);
  }, [isAwaitingResponse]);


  useEffect(() => {
    if (replyToMessage && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [replyToMessage]);

  const handleSend = () => {
    if (
      (message.trim() || attachments.length > 0) &&
      !disabled &&
      !isRecording &&
      !isLoadingModel &&
      !isTranscribing
    ) {

      setAwaitingResponse(true);

      onSend(message, attachments, replyToMessage?.id);
      setMessage("");
      setAttachments([]);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      setReplyToMessage(null);
    }
  };

  const handleStopGeneration = () => {
    if (onStopGeneration) {
      onStopGeneration();


    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    } else if (e.key === "Escape" && replyToMessage) {

      e.preventDefault();
      setReplyToMessage(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const newFiles = Array.from(e.target.files);
    setAttachments(prev => [...prev, ...newFiles]);
    e.target.value = "";
  };


  const applyTinyAsrEvents = useCallback((events: TinyAsrEvent[]) => {
    let changed = false;
    for (const event of events) {
      if (event.type === "commit") {
        committedWordsRef.current.push(...event.words);
        openWordsRef.current = [];
        tailWordsRef.current = [];
        changed = true;
      } else if (event.type === "replace") {
        committedWordsRef.current = [...event.words];
        openWordsRef.current = [];
        tailWordsRef.current = [];
        changed = true;
      } else if (event.type === "partial") {
        openWordsRef.current = event.open;
        tailWordsRef.current = event.tail;
        changed = true;
      }
    }

    if (!changed) return;

    const spoken = formatTinyAsrWords([
      ...committedWordsRef.current,
      ...openWordsRef.current,
      ...tailWordsRef.current,
    ]);
    const base = baseMessageRef.current;
    if (!base) {
      setMessage(spoken);
    } else if (!spoken) {
      setMessage(base);
    } else {
      const sep = /\s$/.test(base) || spoken.startsWith("\n") ? "" : " ";
      setMessage(`${base}${sep}${spoken}`);
    }
  }, []);

  const stopRecording = useCallback(async () => {
    const active = tinyAsrRef.current;
    if (!active) {
      setIsRecording(false);
      return;
    }

    tinyAsrRef.current = null;
    setIsRecording(false);
    setIsTranscribing(true);
    setVoiceProgress(null);
    setVoiceStatus("Finalizing transcript...");

    try {
      await active.stop();
    } catch (err) {
      console.error("TinyASR stop error:", err);
      setVoiceError(err instanceof Error ? err.message : "Failed to finalize transcript.");
    } finally {
      setIsTranscribing(false);
      setVoiceStatus(null);
      setVoiceProgress(null);
      setTimeout(() => textareaRef.current?.focus(), 50);
    }
  }, []);

  const startRecording = useCallback(async () => {
    if (tinyAsrRef.current || startAbortRef.current) return;

    setVoiceError(null);
    setVoiceProgress(null);
    baseMessageRef.current = messageRef.current;
    committedWordsRef.current = [];
    openWordsRef.current = [];
    tailWordsRef.current = [];

    const controller = new AbortController();
    startAbortRef.current = controller;
    setIsLoadingModel(true);
    setVoiceStatus(
      isTinyAsrModelLoaded(language)
        ? "Starting microphone..."
        : "Preparing TinyASR..."
    );

    try {
      const session = await startTinyAsrRecording(
        language,
        {
          onStatus: (status) => {
            if (controller.signal.aborted) return;
            setVoiceStatus(status.message);
            setVoiceProgress(typeof status.percent === "number" ? status.percent : null);
          },
          onEvents: applyTinyAsrEvents,
          onWarning: (warning) => {
            if (!controller.signal.aborted) {
              setVoiceError(warning);
            }
          },
          onError: (errorMsg) => {
            if (!controller.signal.aborted) {
              setVoiceError(errorMsg);
            }
          },
        },
        { signal: controller.signal }
      );

      if (controller.signal.aborted) {
        session.abort();
        return;
      }

      tinyAsrRef.current = session;
      setIsRecording(true);
      setVoiceProgress(null);
      setVoiceStatus("Listening (TinyASR on-device)...");
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setVoiceStatus(null);
        setVoiceProgress(null);
        return;
      }

      console.error("Failed to start TinyASR:", err);
      const msg =
        err instanceof DOMException && err.name === "NotAllowedError"
          ? "Microphone permission denied. Please allow microphone access."
          : err instanceof Error
            ? err.message
            : "Could not start TinyASR speech recognition.";
      setVoiceError(msg);
      setVoiceStatus(null);
      setVoiceProgress(null);
    } finally {
      if (startAbortRef.current === controller) {
        startAbortRef.current = null;
      }
      setIsLoadingModel(false);
    }
  }, [applyTinyAsrEvents, language]);

  const toggleRecording = useCallback(async () => {
    if (isLoadingModel && startAbortRef.current) {
      startAbortRef.current.abort();
      startAbortRef.current = null;
      setIsLoadingModel(false);
      setVoiceStatus(null);
      setVoiceProgress(null);
      return;
    }

    if (isRecording) {
      await stopRecording();
    } else {
      await startRecording();
    }
  }, [isLoadingModel, isRecording, startRecording, stopRecording]);

  useEffect(() => {
    return () => {
      startAbortRef.current?.abort();
      startAbortRef.current = null;
      if (tinyAsrRef.current) {
        tinyAsrRef.current.abort();
        tinyAsrRef.current = null;
      }
    };
  }, []);

  const removeAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };


  const cancelReply = () => {
    setReplyToMessage(null);
  };


  const truncateReplyText = (text: string, maxLength = 25) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };


  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "auto";
    const maxHeight = 160;
    const nextHeight = Math.min(textarea.scrollHeight, maxHeight);
    textarea.style.height = `${nextHeight}px`;
    textarea.style.overflowY = textarea.scrollHeight > maxHeight ? "auto" : "hidden";
  }, [message]);

  const canSend =
    (message.trim().length > 0 || attachments.length > 0) &&
    !disabled &&
    !awaitingResponse &&
    !isRecording &&
    !isLoadingModel &&
    !isTranscribing;

  const activeModes = [
    thinkingMode && onToggleThinking
      ? {
        key: "thinking",
        label: "Thinking",
        icon: Lightbulb,
        onRemove: onToggleThinking,
        className: "bg-blue-500/10 text-blue-600 border-blue-500/20 dark:bg-blue-500/15 dark:text-blue-400 dark:border-blue-400/25",
      }
      : null,
    webSearchMode && onToggleWebSearch
      ? {
        key: "web-search",
        label: "Web search",
        icon: Globe,
        onRemove: onToggleWebSearch,
        className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:bg-emerald-500/15 dark:text-emerald-400 dark:border-emerald-400/25",
      }
      : null,
    engineeringMode && onToggleEngineering
      ? {
        key: "engineering",
        label: "Engineering",
        icon: Wrench,
        onRemove: onToggleEngineering,
        className: "bg-orange-500/10 text-orange-600 border-orange-500/20 dark:bg-orange-500/15 dark:text-orange-400 dark:border-orange-400/25",
      }
      : null,
    isPrivateMode && togglePrivateMode
      ? {
        key: "private",
        label: "Private",
        icon: EyeOff,
        onRemove: togglePrivateMode,
        className: "bg-red-500/10 text-red-600 border-red-500/20 dark:bg-red-500/15 dark:text-red-400 dark:border-red-400/25",
      }
      : null,
  ].filter(Boolean) as Array<{
    key: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    onRemove: () => void;
    className: string;
  }>;

  const hasToggleButtons = Boolean(onToggleWebSearch || onToggleThinking || onToggleEngineering);

  return (
    <>
      <div className="flex flex-col w-full max-w-[80ch] py-1">
        {replyToMessage && (
          <div className="flex items-center justify-between mb-2 px-3 py-2 rounded-xl border border-border/60 bg-muted/50 dark:border-white/10 dark:bg-gray-900/60">
            <div className="flex items-start gap-2">
              <CornerUpLeft className="h-4 w-4 mt-0.5 shrink-0" />
              <div>
                <div className="text-xs font-medium">
                  Replying to {replyToMessage.isUser ? "yourself" : "AI Assistant"}
                </div>
                <div className="text-xs opacity-80">
                  {truncateReplyText(replyToMessage.content, 40)}
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 rounded-full"
              onClick={cancelReply}
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        )}

        {attachments.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2">
            {attachments.map((file, index) => (
              <div
                key={index}
                className="flex items-center rounded-full border border-border/60 bg-muted/80 pl-3 pr-1 py-1 text-xs dark:border-white/10 dark:bg-gray-900/70"
              >
                <span className="max-w-[160px] truncate">{file.name}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-5 w-5 ml-1 rounded-full"
                  onClick={() => removeAttachment(index)}
                  aria-label={`Remove ${file.name}`}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
        )}

        <div
          className={cn(
            "relative flex flex-col rounded-2xl border bg-background/95 shadow-sm backdrop-blur-md transition-colors",
            "border-border/80 dark:border-white/10 dark:bg-[#0d1117]/90",
            "focus-within:border-foreground/25 focus-within:ring-1 focus-within:ring-foreground/10",
            "dark:focus-within:border-white/25 dark:focus-within:ring-white/10"
          )}
        >
          {activeModes.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 px-3 pt-2.5">
              {activeModes.map(({ key, label, icon: Icon, onRemove, className }) => (
                <button
                  key={key}
                  type="button"
                  onClick={onRemove}
                  disabled={awaitingResponse && key !== "private"}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50",
                    className
                  )}
                  aria-label={`Disable ${label.toLowerCase()} mode`}
                >
                  <Icon className="h-3 w-3" />
                  <span>{label}</span>
                  <X className="h-3 w-3 opacity-70" />
                </button>
              ))}
            </div>
          )}

          <textarea
            ref={textareaRef}
            placeholder={replyToMessage ? "Type your reply..." : placeholder}
            className={cn(
              "chat-input-textarea w-full resize-none border-0 bg-transparent px-4 pb-2 text-sm leading-relaxed",
              activeModes.length > 0 ? "pt-2 min-h-[42px]" : "pt-3 min-h-[48px]",
              "max-h-[160px] overflow-y-hidden",
              "placeholder:text-muted-foreground dark:placeholder:text-gray-500",
              "focus-visible:outline-none focus-visible:ring-0",
              "disabled:cursor-not-allowed disabled:opacity-50"
            )}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled || awaitingResponse || isTranscribing}
            readOnly={isRecording}
            rows={1}
          />

          {(voiceStatus || voiceError) && (
            <div className="flex items-center justify-between gap-2 px-3 pb-1.5 text-[11px]">
              <div className="flex min-w-0 flex-1 items-center gap-2">
                {voiceError ? (
                  <span className="truncate text-red-600 dark:text-red-400">{voiceError}</span>
                ) : (
                  <>
                    <span
                      className={cn(
                        "h-1.5 w-1.5 shrink-0 rounded-full",
                        isRecording
                          ? "bg-red-500 animate-pulse"
                          : "bg-foreground/50 animate-pulse"
                      )}
                    />
                    <span className="truncate text-muted-foreground dark:text-gray-400">
                      {voiceStatus}
                    </span>
                    {voiceProgress !== null && (
                      <div className="h-1 w-20 shrink-0 overflow-hidden rounded-full bg-muted dark:bg-white/10">
                        <div
                          className="h-full bg-foreground/70 transition-all duration-150 dark:bg-white/80"
                          style={{ width: `${Math.min(100, Math.max(0, voiceProgress))}%` }}
                        />
                      </div>
                    )}
                  </>
                )}
              </div>
              {voiceError && (
                <button
                  type="button"
                  onClick={() => setVoiceError(null)}
                  className="shrink-0 rounded-full p-0.5 text-muted-foreground hover:text-foreground"
                  aria-label="Dismiss voice error"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          )}

          <div className="flex items-center justify-between gap-2 px-2.5 pb-2.5 pt-0.5">
            <div className="flex items-center gap-1">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                className="sr-only"
                onChange={handleFileChange}
                disabled={disabled || awaitingResponse}
              />
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0 rounded-full text-muted-foreground hover:bg-muted/80 hover:text-foreground dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-gray-200"
                    onClick={() => {
                      if (disabled || awaitingResponse) return;
                      fileInputRef.current?.click();
                    }}
                    disabled={disabled || awaitingResponse}
                    aria-label="Attach files"
                  >
                    <Paperclip className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p className="text-xs">Attach files</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    variant={isRecording ? "default" : "ghost"}
                    size="icon"
                    className={cn(
                      "h-8 w-8 shrink-0 rounded-full",
                      isRecording
                        ? "bg-red-500 hover:bg-red-600 text-white"
                        : "text-muted-foreground hover:bg-muted/80 hover:text-foreground dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-gray-200"
                    )}
                    onClick={toggleRecording}
                    disabled={disabled || awaitingResponse || isTranscribing}
                    aria-label={isLoadingModel ? "Cancel loading speech model" : isRecording ? "Stop recording" : "Start voice input"}
                  >
                    {isLoadingModel || isTranscribing ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : isRecording ? (
                      <Square className="h-3.5 w-3.5 fill-current" />
                    ) : (
                      <Mic className="h-4 w-4" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p className="text-xs">
                    {isLoadingModel
                      ? voiceStatus || "Loading TinyASR model... (click to cancel)"
                      : isTranscribing
                        ? "Finalizing transcript..."
                        : isRecording
                          ? "Stop recording"
                          : "Start voice input (TinyASR, on-device)"}
                  </p>
                </TooltipContent>
              </Tooltip>

              {hasToggleButtons && (
                <div className="mx-1 h-4 w-px bg-border dark:bg-white/10" aria-hidden="true" />
              )}

              {onToggleWebSearch && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className={cn(
                        "h-8 w-8 rounded-full border border-transparent transition-colors",
                        webSearchMode
                          ? "border-emerald-500/25 bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/20 dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-400 dark:hover:bg-emerald-500/25"
                          : "text-muted-foreground hover:bg-muted/80 hover:text-foreground dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-gray-200"
                      )}
                      onClick={onToggleWebSearch}
                      disabled={awaitingResponse}
                      aria-label={webSearchMode ? "Disable web search" : "Enable web search"}
                      aria-pressed={webSearchMode}
                    >
                      <Globe className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="top">
                    <p className="text-xs">
                      {webSearchMode ? "Web search enabled" : "Enable web search"}
                    </p>
                  </TooltipContent>
                </Tooltip>
              )}

              {onToggleThinking && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className={cn(
                        "h-8 w-8 rounded-full border border-transparent transition-colors",
                        thinkingMode
                          ? "border-blue-500/25 bg-blue-500/15 text-blue-600 hover:bg-blue-500/20 dark:border-blue-400/25 dark:bg-blue-500/15 dark:text-blue-400 dark:hover:bg-blue-500/25"
                          : "text-muted-foreground hover:bg-muted/80 hover:text-foreground dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-gray-200"
                      )}
                      onClick={onToggleThinking}
                      disabled={awaitingResponse}
                      aria-label={thinkingMode ? "Disable Deep Think" : "Enable Deep Think"}
                      aria-pressed={thinkingMode}
                    >
                      <Lightbulb className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="top">
                    <p className="text-xs">
                      {thinkingMode ? "Deep Think enabled" : "Enable Deep Think"}
                    </p>
                  </TooltipContent>
                </Tooltip>
              )}

              {onToggleEngineering && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className={cn(
                        "h-8 w-8 rounded-full border border-transparent transition-colors",
                        engineeringMode
                          ? "border-orange-500/25 bg-orange-500/15 text-orange-600 hover:bg-orange-500/20 dark:border-orange-400/25 dark:bg-orange-500/15 dark:text-orange-400 dark:hover:bg-orange-500/25"
                          : "text-muted-foreground hover:bg-muted/80 hover:text-foreground dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-gray-200"
                      )}
                      onClick={onToggleEngineering}
                      disabled={awaitingResponse}
                      aria-label={engineeringMode ? "Disable engineering mode" : "Enable engineering mode"}
                      aria-pressed={engineeringMode}
                    >
                      <Wrench className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="top">
                    <p className="text-xs">
                      {engineeringMode ? "Engineering mode enabled" : "Enable engineering mode"}
                    </p>
                  </TooltipContent>
                </Tooltip>
              )}
            </div>

            {awaitingResponse ? (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    onClick={handleStopGeneration}
                    size="icon"
                    className="h-8 w-8 shrink-0 rounded-full bg-foreground text-background hover:opacity-90 dark:bg-white dark:text-gray-950"
                    aria-label="Stop generating"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p className="text-xs">Stop generating</p>
                </TooltipContent>
              </Tooltip>
            ) : (
              <Button
                type="button"
                size="icon"
                className={cn(
                  "h-8 w-8 shrink-0 rounded-full transition-colors disabled:opacity-100",
                  canSend
                    ? "bg-foreground text-background hover:opacity-90 dark:bg-white dark:text-gray-950"
                    : "bg-muted text-muted-foreground/60 dark:bg-white/10 dark:text-gray-500 cursor-not-allowed"
                )}
                onClick={handleSend}
                disabled={!canSend}
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>

    </>
  );
}
