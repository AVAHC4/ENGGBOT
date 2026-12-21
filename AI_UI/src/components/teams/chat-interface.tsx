"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuTrigger,
} from "@/components/liquid-glass/glass-menu"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message"
import { cn } from "@/lib/utils"
import { Ellipsis, MoreVertical, Search, Paperclip, Smile, Plus, X, Trash2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { TeamManagementDialog } from "@/components/teams/team-management-dialog"
import { AddPeopleDialog } from "@/components/teams/add-people-dialog"
import { getCurrentUser } from "@/lib/user"
import { deleteTeamMessage, fetchMessages, sendMessage, listTeamMembers, archiveTeam } from "@/lib/teams-api"
import { supabaseClient } from "@/lib/supabase-client"

interface TeamMessage {
  id: string
  sender: string
  content: string
  timestamp: string
  isOwn: boolean
  avatar?: string
  serverTs?: string
}

type DeleteScope = "me" | "everyone"

interface Team {
  id: string
  name: string
  lastMessage: string
  timestamp: string
  avatar?: string
  unreadCount?: number
  isOnline?: boolean
}

interface ChatInterfaceProps {
  selectedTeamId: string | null
  teams: Team[]
  onTeamNameUpdate: (teamId: string, newName: string) => void
  onTeamAvatarUpdate?: (teamId: string, newAvatar: string) => void
  onLeaveTeam?: (teamId: string) => void
  onArchiveTeam?: (teamId: string) => void
}





const encodeKeyPart = (value: string) => {
  try {
    return btoa(encodeURIComponent(value.toLowerCase()))
  } catch {
    return value.toLowerCase()
  }
}

const getHiddenStorageKey = (teamId: string, email: string) => {
  return `teams-hidden-${teamId}-${encodeKeyPart(email)}`
}

const loadHiddenMessages = (teamId: string, email: string) => {
  try {
    const stored = localStorage.getItem(getHiddenStorageKey(teamId, email))
    if (!stored) return new Set<string>()
    const parsed = JSON.parse(stored)
    if (Array.isArray(parsed)) {
      return new Set<string>(parsed)
    }
    return new Set<string>()
  } catch {
    return new Set<string>()
  }
}

const persistHiddenMessages = (teamId: string, email: string, ids: Set<string>) => {
  try {
    localStorage.setItem(getHiddenStorageKey(teamId, email), JSON.stringify(Array.from(ids)))
  } catch {

  }
}

export function ChatInterface({ selectedTeamId, teams, onTeamNameUpdate, onTeamAvatarUpdate, onLeaveTeam, onArchiveTeam }: ChatInterfaceProps) {
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState<TeamMessage[]>([])
  const [showTeamManagement, setShowTeamManagement] = useState(false)
  const [showAddPeople, setShowAddPeople] = useState(false)
  const [hiddenMessageIds, setHiddenMessageIds] = useState<Set<string>>(new Set())
  const [openMessageMenuId, setOpenMessageMenuId] = useState<string | null>(null)
  const [pendingDelete, setPendingDelete] = useState<{ messageId: string; scope: DeleteScope } | null>(null)
  const [teamMembers, setTeamMembers] = useState(0)
  const [showSearch, setShowSearch] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const sseRef = useRef<EventSource | null>(null)
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const lastRefreshRef = useRef<number>(0)
  const lastServerTsRef = useRef<string | null>(null)
  const hiddenMessageIdsRef = useRef<Set<string>>(new Set())

  useEffect(() => {
    hiddenMessageIdsRef.current = hiddenMessageIds
  }, [hiddenMessageIds])

  useEffect(() => {
    setPendingDelete(null)
    setOpenMessageMenuId(null)
    if (!selectedTeamId) {
      const empty = new Set<string>()
      setHiddenMessageIds(empty)
      hiddenMessageIdsRef.current = empty
      return
    }
    const user = getCurrentUser()
    const loaded = loadHiddenMessages(selectedTeamId, user.email)
    hiddenMessageIdsRef.current = loaded
    setHiddenMessageIds(loaded)
  }, [selectedTeamId])

  useEffect(() => {
    if (!selectedTeamId) {
      setMessages([])
      if (sseRef.current) {
        sseRef.current.close()
        sseRef.current = null
      }
      if (pollRef.current) {
        clearInterval(pollRef.current)
        pollRef.current = null
      }
      return
    }

    let cancelled = false
    const load = async () => {
      try {
        const u = getCurrentUser()
        const data = await fetchMessages(selectedTeamId)
        if (cancelled) return
        const mapped: TeamMessage[] = data.map((m) => ({
          id: m.id,
          sender: m.sender_name || m.sender_email,
          content: m.content,
          timestamp: new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isOwn: m.sender_email?.toLowerCase() === u.email.toLowerCase(),
          serverTs: m.created_at,
        }))
        const visible = mapped.filter((m) => !hiddenMessageIdsRef.current.has(m.id))
        setMessages(visible)
        lastRefreshRef.current = Date.now()
        if (data.length > 0) {
          lastServerTsRef.current = data[data.length - 1].created_at
        }
      } catch (e) {
        console.error('Failed to fetch messages', e)
      }
    }
    load()


    let channel: ReturnType<NonNullable<typeof supabaseClient>["channel"]> | null = null
    if (supabaseClient) {
      try {
        channel = supabaseClient
          .channel(`messages-client-${selectedTeamId}`)
          .on(
            'postgres_changes',
            { event: 'INSERT', schema: 'public', table: 'messages', filter: `team_id=eq.${selectedTeamId}` },
            (payload) => {
              try {
                const row: any = payload.new
                const u = getCurrentUser()
                const msg: TeamMessage = {
                  id: row.id,
                  sender: row.sender_name || row.sender_email,
                  content: row.content,
                  timestamp: new Date(row.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                  isOwn: row.sender_email?.toLowerCase() === u.email.toLowerCase(),
                  serverTs: row.created_at,
                }
                if (hiddenMessageIdsRef.current.has(msg.id)) {
                  return
                }
                setMessages((prev) => (prev.some((p) => p.id === msg.id) ? prev : [...prev, msg]))
                lastRefreshRef.current = Date.now()
                lastServerTsRef.current = row.created_at
              } catch { }
            }
          )
          .subscribe()
      } catch {

      }
    }


    if (sseRef.current) {
      try { sseRef.current.close() } catch { }
      sseRef.current = null
    }
    const es = new EventSource(`/api/teams/${selectedTeamId}/stream`)
    sseRef.current = es
    es.onopen = () => {


    }
    es.onmessage = (evt) => {
      try {
        const u = getCurrentUser()
        const m = JSON.parse(evt.data)
        if (hiddenMessageIdsRef.current.has(m.id)) {
          return
        }
        setMessages((prev) => {
          if (prev.some((p) => p.id === m.id)) return prev
          const msg: TeamMessage = {
            id: m.id,
            sender: m.sender_name || m.sender_email,
            content: m.content,
            timestamp: new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isOwn: m.sender_email?.toLowerCase() === u.email.toLowerCase(),
          }
          return [...prev, msg]
        })
        lastRefreshRef.current = Date.now()
      } catch { }
    }
    es.onerror = () => {


    }


    if (pollRef.current) {
      clearInterval(pollRef.current)
      pollRef.current = null
    }
    pollRef.current = setInterval(async () => {
      try {
        const now = Date.now()

        if (now - lastRefreshRef.current > 400) {
          const since = lastServerTsRef.current || undefined
          const u = getCurrentUser()
          const data = await fetchMessages(selectedTeamId, 200, since)
          if (!data || data.length === 0) return
          const mapped: TeamMessage[] = data.map((m) => ({
            id: m.id,
            sender: m.sender_name || m.sender_email,
            content: m.content,
            timestamp: new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isOwn: m.sender_email?.toLowerCase() === u.email.toLowerCase(),
            serverTs: m.created_at,
          }))
          const filtered = mapped.filter((m) => !hiddenMessageIdsRef.current.has(m.id))
          setMessages((prev) => {
            const seen = new Set(prev.map((p) => p.id))
            const added = filtered.filter((m) => !seen.has(m.id))
            return added.length ? [...prev, ...added] : prev
          })
          lastRefreshRef.current = Date.now()
          lastServerTsRef.current = data[data.length - 1].created_at
        }
      } catch { }
    }, 300)


    const onFocus = () => load()
    const onVis = () => { if (!document.hidden) load() }
    window.addEventListener('focus', onFocus)
    document.addEventListener('visibilitychange', onVis)

    return () => {
      cancelled = true
      if (channel && supabaseClient) {
        try { supabaseClient.removeChannel(channel) } catch { }
        channel = null
      }
      if (sseRef.current) {
        try { sseRef.current.close() } catch { }
        sseRef.current = null
      }
      if (pollRef.current) {
        clearInterval(pollRef.current)
        pollRef.current = null
      }
      window.removeEventListener('focus', onFocus)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [selectedTeamId])


  useEffect(() => {
    if (selectedTeamId) {
      listTeamMembers(selectedTeamId)
        .then(members => setTeamMembers(members.length))
        .catch(() => setTeamMembers(0))
    } else {
      setTeamMembers(0)
    }
  }, [selectedTeamId])

  const handleSendMessage = async () => {
    if (!message.trim() || !selectedTeamId) return
    const u = getCurrentUser()
    const content = message
    setMessage("")
    try {
      const saved = await sendMessage(selectedTeamId, content, u.email, u.name)

      setMessages((prev) => {
        if (prev.some((p) => p.id === saved.id)) return prev
        return [
          ...prev,
          {
            id: saved.id,
            sender: saved.sender_name || saved.sender_email,
            content: saved.content,
            timestamp: new Date(saved.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isOwn: true,
            serverTs: saved.created_at,
          },
        ]
      })
      lastRefreshRef.current = Date.now()
      lastServerTsRef.current = saved.created_at
    } catch (e) {
      console.error('Failed to send message', e)
      alert('Failed to send message')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleContextMenu = (event: React.MouseEvent<HTMLDivElement>, messageId: string) => {
    event.preventDefault()
    setOpenMessageMenuId(messageId)
  }

  const requestDelete = (messageId: string, scope: DeleteScope) => {
    setPendingDelete({ messageId, scope })
  }

  const handleDeleteForMe = (messageId: string) => {
    if (!selectedTeamId) return
    const u = getCurrentUser()
    const next = new Set(hiddenMessageIdsRef.current)
    next.add(messageId)
    hiddenMessageIdsRef.current = next
    setHiddenMessageIds(next)
    persistHiddenMessages(selectedTeamId, u.email, next)
    setMessages((prev) => prev.filter((m) => m.id !== messageId))
  }

  const handleDeleteForEveryone = async (messageId: string) => {
    if (!selectedTeamId) return
    const u = getCurrentUser()
    try {
      await deleteTeamMessage(selectedTeamId, messageId, u.email)
      setMessages((prev) => prev.filter((m) => m.id !== messageId))
    } catch (error) {
      console.error('Failed to delete message', error)
      alert('Unable to delete message for everyone')
    }
  }

  const confirmDelete = () => {
    if (!pendingDelete) return
    const { messageId, scope } = pendingDelete
    if (scope === "me") {
      handleDeleteForMe(messageId)
    } else {
      void handleDeleteForEveryone(messageId)
    }
  }

  if (!selectedTeamId) {
    return (
      <div className="flex items-center justify-center h-full bg-transparent">
        <div className="text-center">
          { }
          <div className="w-40 h-40 mx-auto mb-6 rounded-full flex items-center justify-center opacity-15">
            <div className="w-32 h-32 rounded-full flex items-center justify-center bg-muted">
              <svg className="w-16 h-16 text-muted-foreground" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
            </div>
          </div>
          <h2 className="text-xl font-semibold mb-2 text-foreground">Welcome to Teams</h2>
          <p className="text-muted-foreground">Select a team to start chatting</p>
        </div>
      </div>
    )
  }

  const team = teams.find((t) => t.id === selectedTeamId)
  const filteredMessages = messages.filter((msg) => {
    if (!searchQuery) return true
    const query = searchQuery.toLowerCase()
    return msg.content.toLowerCase().includes(query) || msg.sender.toLowerCase().includes(query)
  })
  const messageGroups: TeamMessage[][] = []
  for (const msg of filteredMessages) {
    const lastGroup = messageGroups[messageGroups.length - 1]
    const prev = lastGroup?.[lastGroup.length - 1]
    const sameSender =
      prev &&
      prev.isOwn === msg.isOwn &&
      (msg.isOwn || prev.sender === msg.sender)
    if (sameSender) {
      lastGroup.push(msg)
    } else {
      messageGroups.push([msg])
    }
  }

  return (
    <div className="flex flex-col h-full bg-transparent">
      {/* Liquid Glass Header */}
      <div
        className="
          relative flex items-center justify-between px-6 py-4 
          border-b border-white/[0.06]
          bg-gradient-to-r from-zinc-900/90 via-zinc-900/95 to-black/95
          backdrop-blur-xl
        "
      >
        {/* Subtle header shine */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,0.03) 0%, transparent 100%)',
          }}
        />
        <div
          className="relative cursor-pointer rounded-xl py-2 px-3 -my-2 -ml-3 transition-all duration-200 hover:bg-white/[0.05] flex-1 flex items-center gap-3 mr-4"
          onClick={() => setShowTeamManagement(true)}
        >
          <Avatar className="h-10 w-10 flex-shrink-0 ring-2 ring-white/10 shadow-lg">
            <AvatarImage src={team?.avatar || "/placeholder.svg"} alt={team?.name} />
            <AvatarFallback className="font-medium bg-zinc-800 text-white/80 text-sm">
              {team?.name
                .split(" ")
                .map((word) => word[0])
                .join("")
                .slice(0, 2).toLowerCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="font-semibold text-white">{team?.name}</h2>
            <div className="flex items-center gap-2">
              {/* Member indicator dot */}
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_8px_2px_rgba(59,130,246,0.5)]" />
              <p className="text-sm text-white/50">{teamMembers} members</p>
            </div>
          </div>
        </div>

        <div className="relative flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className={`h-9 w-9 rounded-full transition-colors ${showSearch ? 'text-white bg-white/10' : 'text-white/50 hover:text-white/80 hover:bg-white/[0.08]'}`}
            onClick={() => {
              setShowSearch(!showSearch)
              if (!showSearch) {
                setTimeout(() => searchInputRef.current?.focus(), 100)
              } else {
                setSearchQuery("")
              }
            }}
          >
            <Search className="h-4 w-4" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full text-white/50 hover:text-white/80 hover:bg-white/[0.08] transition-colors">
                <Plus className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-zinc-900/95 border-white/10 backdrop-blur-xl">
              <DropdownMenuItem onClick={() => setShowAddPeople(true)} className="text-white/80 focus:bg-white/10 focus:text-white">Add People</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full text-white/50 hover:text-white/80 hover:bg-white/[0.08] transition-colors">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-zinc-900/95 border-white/10 backdrop-blur-xl">
              <DropdownMenuItem onClick={() => setShowTeamManagement(true)} className="text-white/80 focus:bg-white/10 focus:text-white">Team Info</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setShowAddPeople(true)} className="text-white/80 focus:bg-white/10 focus:text-white">Add Members</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setShowTeamManagement(true)} className="text-white/80 focus:bg-white/10 focus:text-white">Manage Team</DropdownMenuItem>
              <DropdownMenuItem className="text-white/80 focus:bg-white/10 focus:text-white">Archive Team</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {showSearch && (
        <div className="px-6 py-3 border-b border-border bg-muted/30">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search messages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2 bg-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery("")
                  setShowSearch(false)
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          {searchQuery && (
            <p className="text-xs text-muted-foreground mt-2">
              {filteredMessages.length} results found
            </p>
          )}
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6 bg-transparent" onScroll={() => setOpenMessageMenuId(null)}>
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              { }
              <div className="w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center opacity-15">
                <div className="w-28 h-28 rounded-full flex items-center justify-center bg-muted">
                  <svg className="w-14 h-14 text-muted-foreground" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-medium mb-2 text-foreground">Start chatting with {team?.name}</h3>
              <p className="text-muted-foreground">Send a message to get the conversation started</p>
            </div>
          </div>
        ) : (
          messageGroups.map((group) => (
            <MessageGroup
              key={group[0].id}
              className={group[0].isOwn ? "gap-2.5" : "gap-1"}
            >
              {group.map((msg, index) => {
                const isFirstInGroup = index === 0
                const isLastInGroup = index === group.length - 1
                const isMenuOpen = openMessageMenuId === msg.id

                return (
                  <Message
                    key={msg.id}
                    align={msg.isOwn ? "end" : "start"}
                    className="gap-2"
                  >
                    {!msg.isOwn &&
                      (isLastInGroup ? (
                        <MessageAvatar className="size-8 bg-neutral-200 dark:bg-[#262626]">
                          <Avatar className="size-8">
                            <AvatarImage src={msg.avatar || "/placeholder.svg"} alt={msg.sender} />
                            <AvatarFallback className="bg-neutral-200 text-xs font-medium text-neutral-700 dark:bg-[#262626] dark:text-neutral-200">
                              {msg.sender
                                .split(" ")
                                .map((n) => n[0])
                                .join("")
                                .slice(0, 2)}
                            </AvatarFallback>
                          </Avatar>
                        </MessageAvatar>
                      ) : (
                        <div className="size-8 shrink-0" aria-hidden />
                      ))}
                    <MessageContent className={cn("gap-1.5", msg.isOwn ? "items-end" : "items-start")}>
                      {!msg.isOwn && isFirstInGroup && (
                        <MessageHeader className="px-1 text-sm font-semibold leading-tight text-foreground">
                          {msg.sender}
                        </MessageHeader>
                      )}
                      <div
                        className={cn(
                          "flex max-w-full min-w-0 items-center gap-1.5",
                          msg.isOwn && "flex-row-reverse"
                        )}
                      >
                        <div
                          title={msg.timestamp}
                          className={cn(
                            "w-fit max-w-xs cursor-pointer rounded-[20px] px-4 py-2 text-sm leading-5 whitespace-pre-wrap wrap-break-word lg:max-w-md",
                            msg.isOwn
                              ? "bg-primary text-primary-foreground"
                              : "bg-neutral-100 text-neutral-900 dark:bg-[#262626] dark:text-neutral-50"
                          )}
                          onContextMenu={(event) => handleContextMenu(event, msg.id)}
                        >
                          {msg.content}
                        </div>
                        <div
                          className={cn(
                            "shrink-0 transition-opacity duration-150",
                            isMenuOpen
                              ? "opacity-100 pointer-events-auto"
                              : "opacity-0 pointer-events-none group-hover/message:opacity-100 group-hover/message:pointer-events-auto group-focus-within/message:opacity-100 group-focus-within/message:pointer-events-auto"
                          )}
                        >
                          <GlassMenu
                            modal={false}
                            open={isMenuOpen}
                            onOpenChange={(open) => {
                              setOpenMessageMenuId((current) => {
                                if (open) return msg.id
                                return current === msg.id ? null : current
                              })
                            }}
                          >
                            <GlassMenuTrigger
                              aria-label="Message options"
                              onClick={() => setOpenMessageMenuId((current) => current === msg.id ? null : msg.id)}
                            >
                              <Ellipsis size={14} aria-hidden />
                            </GlassMenuTrigger>
                            <GlassMenuContent
                              align={msg.isOwn ? "end" : "start"}
                              onCloseAutoFocus={(event) => {
                                if (pendingDelete) event.preventDefault()
                              }}
                            >
                              <GlassMenuItem onSelect={() => requestDelete(msg.id, "me")}>
                                <Trash2 aria-hidden />
                                Delete for me
                              </GlassMenuItem>
                              <GlassMenuSeparator />
                              <GlassMenuItem destructive onSelect={() => requestDelete(msg.id, "everyone")}>
                                <Trash2 aria-hidden />
                                Delete for everyone
                              </GlassMenuItem>
                            </GlassMenuContent>
                          </GlassMenu>
                        </div>
                      </div>
                      {msg.isOwn && isLastInGroup && (
                        <MessageFooter className="px-1 text-xs leading-tight text-muted-foreground">
                          {msg.timestamp}
                        </MessageFooter>
                      )}
                    </MessageContent>
                  </Message>
                )
              })}
            </MessageGroup>
          ))
        )}
      </div>

      {pendingDelete && (
        <AlertDialog
          open
          onOpenChange={(open) => {
            if (!open) setPendingDelete(null)
          }}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                {pendingDelete.scope === "me" ? "Delete for me?" : "Delete for everyone?"}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {pendingDelete.scope === "me"
                  ? "This message will be removed from your view. Other team members will still see it."
                  : "This message will be removed from the chat for all team members."}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                {pendingDelete.scope === "me" ? "Delete for me" : "Delete for everyone"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}

      {/* Liquid Glass Input */}
      <div className="p-4 pb-6 bg-transparent">
        <div
          className="
            relative flex items-center gap-2 px-4 py-3 
            rounded-full 
            bg-gradient-to-r from-zinc-800/60 via-zinc-900/70 to-black/80
            border border-white/[0.08]
            shadow-[0_4px_30px_-4px_rgba(0,0,0,0.4),inset_0_1px_0_0_rgba(255,255,255,0.06)]
            backdrop-blur-xl
            transition-all duration-300
            focus-within:border-white/20 focus-within:shadow-[0_4px_30px_-4px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.1)]
          "
        >
          {/* Subtle liquid shine effect */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none opacity-40"
            style={{
              background: 'radial-gradient(ellipse 60% 40% at 25% 0%, rgba(255,255,255,0.1), transparent)',
            }}
          />
          <input
            type="file"
            className="hidden"
            ref={fileInputRef}
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) {
                setMessage((prev) => prev + ` [Attachment: ${file.name}]`)
              }
            }}
          />
          <Button
            variant="ghost"
            size="icon"
            className="relative h-9 w-9 flex-shrink-0 rounded-full text-white/50 hover:text-white/80 hover:bg-white/10 cursor-pointer transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <Paperclip className="h-4 w-4" />
          </Button>
          <input
            type="text"
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="relative flex-1 bg-transparent border-none outline-none text-sm text-white placeholder:text-white/40"
          />
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="relative h-8 w-8 flex-shrink-0 rounded-full text-white/50 hover:text-white/80 hover:bg-white/10 cursor-pointer transition-colors"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            >
              <Smile className="h-4 w-4" />
            </Button>
            {showEmojiPicker && (
              <div className="absolute bottom-12 right-0 z-50 rounded-2xl p-3 min-w-[280px] bg-gradient-to-br from-zinc-800/95 via-zinc-900/95 to-black/98 border border-white/10 shadow-[0_8px_40px_-8px_rgba(0,0,0,0.6),inset_0_1px_0_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
                <div className="grid grid-cols-8 gap-1">
                  {['😀', '😂', '😍', '🥰', '😊', '😎', '🤔', '😅', '😭', '😤', '🥳', '🤩', '😇', '🙄', '😏', '😴', '👍', '👎', '❤️', '🔥', '✨', '🎉', '💯', '👀', '🙌', '💪', '🤝', '👋', '✅', '❌', '⭐', '💡'].map((emoji) => (
                    <button
                      key={emoji}
                      className="h-8 w-8 flex items-center justify-center text-xl hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                      onClick={() => {
                        setMessage((prev) => prev + emoji)
                        setShowEmojiPicker(false)
                      }}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <TeamManagementDialog
        open={showTeamManagement}
        onOpenChange={setShowTeamManagement}
        teamId={selectedTeamId}
        teamName={team?.name || ""}
        teamAvatar={team?.avatar}
        onTeamNameUpdate={onTeamNameUpdate}
        onTeamAvatarUpdate={onTeamAvatarUpdate}
        onLeaveTeam={onLeaveTeam}
        onArchiveTeam={onArchiveTeam}
      />

      <AddPeopleDialog
        open={showAddPeople}
        onOpenChange={setShowAddPeople}
        teamId={selectedTeamId}
        teamName={team?.name || ""}
      />
    </div>
  )
}
