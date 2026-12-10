"use client"

import type { ComponentProps } from "react"
import { Content } from "@radix-ui/react-dropdown-menu"

import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import styles from "./glass-menu.module.css"

export const GlassMenu = DropdownMenu

type GlassMenuTriggerProps = Pick<ComponentProps<typeof DropdownMenuTrigger>, "aria-label" | "children" | "onClick">

export function GlassMenuTrigger({ children, ...props }: GlassMenuTriggerProps) {
  return (
    <DropdownMenuTrigger
      {...props}
      className={styles.trigger}
      onPointerDown={(event) => {
        // The menu overlaps the trigger. Open on click so the release cannot select an item.
        if (event.button === 0 && !event.ctrlKey) event.preventDefault()
      }}
    >
      <span className={styles.triggerIcon}>{children}</span>
    </DropdownMenuTrigger>
  )
}

type GlassMenuContentProps = Pick<ComponentProps<typeof Content>, "children" | "onCloseAutoFocus"> & {
  align: "start" | "end"
}

export function GlassMenuContent({ children, ...props }: GlassMenuContentProps) {
  return (
    <DropdownMenuPortal>
      <Content {...props} sideOffset={-24} className={styles.content}>
        <div className={styles.items}>{children}</div>
      </Content>
    </DropdownMenuPortal>
  )
}

type GlassMenuItemProps = Pick<ComponentProps<typeof DropdownMenuItem>, "children" | "onSelect"> & {
  destructive?: boolean
}

export function GlassMenuItem({ destructive, ...props }: GlassMenuItemProps) {
  return (
    <DropdownMenuItem
      {...props}
      variant={destructive ? "destructive" : "default"}
      className="min-h-10 rounded-xl px-3 text-white/90 focus:bg-white/10 focus:text-white [&_svg:not([class*='text-'])]:text-current data-[variant=destructive]:text-red-400 data-[variant=destructive]:focus:text-red-300 data-[variant=destructive]:*:[svg]:!text-current"
    />
  )
}

export function GlassMenuSeparator() {
  return <DropdownMenuSeparator className="mx-2 my-0.5 bg-white/12" />
}
