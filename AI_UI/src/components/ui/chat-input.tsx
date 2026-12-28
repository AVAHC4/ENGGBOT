import React, { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Send, Mic, Paperclip, X, Lightbulb, Square, CornerUpLeft, Globe, Wrench, Loader2, EyeOff } from "lucide-react";
import { VoiceInputModal } from "@/components/ui/voice-input-modal";
import { cn } from "@/lib/utils";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useChat } from "@/context/chat-context";







interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}
interface SpeechRecognitionResultList {
  length: number;
  [index: number]: SpeechRecognitionResult;
}
interface SpeechRecognitionResult {
  [index: number]: SpeechRecognitionAlternative;
  isFinal: boolean;
}
interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}
interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: Event & { error: string }) => void) | null;
  onend: (() => void) | null;
  onstart: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition;
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}


const hasWebSpeechAPI = typeof window !== "undefined" &&
  (window.SpeechRecognition || window.webkitSpeechRecognition);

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
  const [message, setMessage] = useState("");
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [attachments, setAttachments] = useState<File[]>([]);
  const [awaitingResponse, setAwaitingResponse] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);


  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [isLoadingModel, setIsLoadingModel] = useState(false);
  const [useWhisper, setUseWhisper] = useState(!hasWebSpeechAPI);
  const [modelLoaded, setModelLoaded] = useState(false);


  const webSpeechRef = useRef<SpeechRecognition | null>(null);


  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const mediaStreamRef = useRef<MediaStream | null>(null);


  useEffect(() => {

  }, []);


  useEffect(() => {
    setAwaitingResponse(isAwaitingResponse);
  }, [isAwaitingResponse]);


  useEffect(() => {
    if (replyToMessage && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [replyToMessage]);

  const handleSend = () => {
    if ((message.trim() || attachments.length > 0) && !disabled) {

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


  const startWebSpeechRecording = useCallback(() => {
    try {
      const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognitionAPI) {
        return false;
      }

      const recognition = new SpeechRecognitionAPI();
      webSpeechRef.current = recognition;

      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      let finalTranscript = "";

      recognition.onstart = () => {
        setIsRecording(true);
        setIsTranscribing(true);
        console.log("Web Speech API recording started");
      };

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        let interimTranscript = "";

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          if (result.isFinal) {
            finalTranscript += result[0].transcript + " ";
          } else {
            interimTranscript += result[0].transcript;
          }
        }

        setMessage((prev) => {
          const baseMessage = prev.replace(/\[.*?\]$/, "").trim();
          const newText = finalTranscript + (interimTranscript ? `[${interimTranscript}]` : "");
          return baseMessage ? `${baseMessage} ${newText}` : newText;
        });
      };

      recognition.onerror = (event: Event & { error: string }) => {
        console.error("Web Speech API error:", event.error);

        if (event.error === "network") {

          console.log("Web Speech API network error - switching to Whisper");
          setUseWhisper(true);
          webSpeechRef.current = null;
          setIsRecording(false);
          setIsTranscribing(false);

          setTimeout(() => startWhisperRecording(), 100);
          return;
        } else if (event.error === "not-allowed") {
          alert("Microphone permission denied. Please allow microphone access.");
        } else if (event.error !== "aborted" && event.error !== "no-speech") {
          alert(`Speech recognition error: ${event.error}`);
        }
        setIsRecording(false);
        setIsTranscribing(false);
      };

      recognition.onend = () => {
        setMessage((prev) => prev.replace(/\[.*?\]/g, "").trim());
        setIsRecording(false);
        setIsTranscribing(false);
        setTimeout(() => textareaRef.current?.focus(), 50);
        console.log("Web Speech API recording stopped");
      };

      recognition.start();
      return true;
    } catch (err) {
      console.error("Failed to start Web Speech API:", err);
      return false;
    }

  }, []);

  const stopWebSpeechRecording = useCallback(() => {
    try {
      webSpeechRef.current?.stop();
      webSpeechRef.current = null;
    } catch (err) {
      console.error("Error stopping Web Speech API:", err);
    }
  }, []);


  const startWhisperRecording = useCallback(async () => {
    console.log("Whisper recording temporarily disabled for debugging.");
    alert("Whisper recording is temporarily unavailable.");
  }, []);

  const stopWhisperRecording = useCallback(async () => {
    console.log("Whisper recording disabled.");
    setIsRecording(false);
  }, []);


  const startRecording = useCallback(async () => {
    if (useWhisper) {

      await startWhisperRecording();
    } else {

      const started = startWebSpeechRecording();
      if (!started) {

        console.log("Web Speech API not available, falling back to Whisper");
        setUseWhisper(true);
        await startWhisperRecording();
      }
    }
  }, [useWhisper, startWebSpeechRecording, startWhisperRecording]);

  const stopRecording = useCallback(async () => {
    if (webSpeechRef.current) {
      stopWebSpeechRecording();
    } else {
      await stopWhisperRecording();
    }
  }, [stopWebSpeechRecording, stopWhisperRecording]);

  const toggleRecording = useCallback(async () => {
    if (isRecording) {
      await stopRecording();
    } else {
      await startRecording();
    }
  }, [isRecording, startRecording, stopRecording]);


  useEffect(() => {
    const mediaRecorder = mediaRecorderRef.current;
    const mediaStream = mediaStreamRef.current;
    return () => {
      stopWebSpeechRecording();
      if (mediaRecorder && mediaRecorder.state !== "inactive") {
        mediaRecorder.stop();
      }
      if (mediaStream) {
        mediaStream.getTracks().forEach((t: MediaStreamTrack) => t.stop());
      }
    };
  }, [stopWebSpeechRecording]);



  const handleVoiceTranscription = (transcription: string) => {
    setMessage(prev => prev + transcription);


    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
      }
    }, 100);
  };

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

  const canSend = (message.trim().length > 0 || attachments.length > 0) && !disabled && !awaitingResponse && !isTranscribing;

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
      <div className="flex flex-col w-full max-w-3xl mx-auto px-2 py-1">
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
            rows={1}
          />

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
                    disabled={disabled || awaitingResponse || isLoadingModel || isTranscribing}
                    aria-label={isLoadingModel ? "Loading speech model..." : isRecording ? "Stop recording" : "Start voice input"}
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
                      ? "Loading speech model... (first time takes ~30s)"
                      : isTranscribing
                        ? "Transcribing..."
                        : isRecording
                          ? "Stop recording"
                          : useWhisper
                            ? "Start voice input (offline)"
                            : "Start voice input"}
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

      <VoiceInputModal
        isOpen={isVoiceModalOpen}
        onClose={() => setIsVoiceModalOpen(false)}
        onTranscription={handleVoiceTranscription}
      />
    </>
  );
}
