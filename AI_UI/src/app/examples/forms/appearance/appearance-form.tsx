"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { ChevronDown } from "lucide-react"
import { useForm } from "react-hook-form"
import { useTheme } from "next-themes"
import { z } from "zod"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useToast } from "@/hooks/use-toast"
import { useBackground } from "@/context/background-context"
import { useAvatar } from "@/context/avatar-context"
import { useFont } from "@/context/font-context"
import { ProfileCard } from "@/components/ui/profile-card"
import { compressImage } from "@/lib/image-utils"
import { generateTransitionCSS } from "@/lib/theme-animations"


function getUserEmail(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const userData = localStorage.getItem('user_data')
    if (userData) {
      const parsed = JSON.parse(userData)
      return parsed.email || null
    }
    return localStorage.getItem('user_email') || null
  } catch {
    return null
  }
}

const appearanceFormSchema = z.object({
  theme: z.enum(["light", "dark"], {
    required_error: "Please select a theme.",
  }),
  font: z.enum(["inter", "manrope", "system", "sohne", "serif", "playfair", "outfit", "fira-code", "plus-jakarta", "lora"], {
    invalid_type_error: "Select a font",
    required_error: "Please select a font.",
  }),
  background: z.enum([
    "flicker",
    "radial-vignette",
    "sunset-gradient",
    "solid",
  ] as const),
})

type AppearanceFormValues = z.infer<typeof appearanceFormSchema>

export function AppearanceForm() {
  const { theme, resolvedTheme, setTheme } = useTheme()
  const activeTheme: "light" | "dark" =
    resolvedTheme === "light" || resolvedTheme === "dark"
      ? resolvedTheme
      : theme === "light" || theme === "dark"
        ? theme
        : "dark"
  const { toast } = useToast()
  const [isMounted, setIsMounted] = React.useState(false);
  const { background, setBackground, options } = useBackground()
  const { font, setFont } = useFont()
  const { avatar: profileImage, setAvatar: setProfileImage } = useAvatar()
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const saveTimeoutRef = React.useRef<NodeJS.Timeout | null>(null)
  const isInitialLoadRef = React.useRef(true)
  const hasLoadedRef = React.useRef(false)
  const activeThemeRef = React.useRef(activeTheme)
  const activeBackgroundRef = React.useRef(background)
  activeThemeRef.current = activeTheme
  activeBackgroundRef.current = background

  const form = useForm<AppearanceFormValues>({
    resolver: zodResolver(appearanceFormSchema),
    defaultValues: {
      theme: "dark",
      font: "inter",
      background: "flicker",
    },
  })


  React.useEffect(() => {
    if (hasLoadedRef.current) return
    hasLoadedRef.current = true

    const loadData = async () => {
      if (resolvedTheme === "light" || resolvedTheme === "dark") {
        form.setValue("theme", resolvedTheme);
      } else if (theme === "light" || theme === "dark") {
        form.setValue("theme", theme);
      }
      if (background) {
        form.setValue("background", background as AppearanceFormValues["background"])
      }
      if (font) {
        form.setValue("font", font as AppearanceFormValues["font"])
      }





      const email = getUserEmail()
      if (email) {
        try {
          const response = await fetch(`/api/settings?email=${encodeURIComponent(email)}`)
          if (response.ok) {
            const { settings } = await response.json()
            if (settings) {
              if (settings.font) form.setValue("font", settings.font)
            }
          }
        } catch (e) {
          console.error("Failed to load appearance settings from database:", e)
        }
      }

      setIsMounted(true);

      setTimeout(() => {
        isInitialLoadRef.current = false
      }, 1000)
    }

    loadData()
  }, [theme, resolvedTheme, background, font, form]);


  const autoSave = React.useCallback(async (data: AppearanceFormValues) => {
    if (isInitialLoadRef.current) return

    const email = getUserEmail()
    if (email) {
      try {
        const response = await fetch('/api/settings', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email,
            theme: activeThemeRef.current,
            font: data.font,
            background: activeBackgroundRef.current,
          }),
        })

        if (!response.ok) {
          console.error('Failed to save appearance settings to database')
        }
      } catch (e) {
        console.error('Error saving appearance settings:', e)
      }
    }

    toast({
      title: "Preferences saved!",
      description: "Your changes have been auto-saved.",
    })
  }, [toast])


  React.useEffect(() => {
    const subscription = form.watch((data) => {
      if (isInitialLoadRef.current || !isMounted) return


      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current)
      }


      saveTimeoutRef.current = setTimeout(() => {
        const formData = data as AppearanceFormValues
        if (formData.theme && formData.font && formData.background) {
          autoSave(formData)
        }
      }, 500)
    })

    return () => {
      subscription.unsubscribe()
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current)
      }
    }
  }, [form, autoSave, isMounted])



  if (!isMounted) {
    return null;
  }




  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const compressedBase64 = await compressImage(file);
        setProfileImage(compressedBase64);
        toast({
          title: "Profile picture updated!",
          description: "Your changes have been saved.",
        });
      } catch (error) {
        console.error("Error compressing image:", error);
        toast({
          title: "Error",
          description: "Failed to process image. Please try another one.",
          variant: "destructive",
        });
      }
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <Form {...form}>
      <div className="space-y-8">
        <FormField
          control={form.control}
          name="font"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Font</FormLabel>
              <div className="relative w-max">
                <FormControl>
                  <select
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "w-[200px] appearance-none font-normal"
                    )}
                    {...field}
                    onChange={(e) => {
                      field.onChange(e);
                      setFont(e.target.value as any);
                    }}
                  >
                    <option value="inter">Inter</option>
                    <option value="manrope">Manrope</option>
                    <option value="system">System</option>
                    <option value="sohne">Söhne</option>
                    <option value="serif">Serif</option>
                    <option value="playfair">Playfair Display</option>
                    <option value="outfit">Outfit</option>
                    <option value="fira-code">Fira Code</option>
                    <option value="plus-jakarta">Plus Jakarta Sans</option>
                    <option value="lora">Lora</option>
                  </select>
                </FormControl>
                <ChevronDown className="absolute right-3 top-2.5 h-4 w-4 opacity-50" />
              </div>
              <FormDescription>
                Set the font you want to use in the dashboard.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="theme"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel>Theme</FormLabel>
              <FormDescription>
                Select the theme for the dashboard.
              </FormDescription>
              <FormMessage />
              <RadioGroup
                onValueChange={(value: "light" | "dark") => {
                  field.onChange(value)

                  // Use View Transitions API for smooth circle-reveal
                  const switchTheme = () => setTheme(value)

                  if (
                    typeof document !== "undefined" &&
                    "startViewTransition" in document &&
                    typeof (document as any).startViewTransition === "function"
                  ) {
                    const STYLE_ID = "theme-transition-styles"
                    const css = generateTransitionCSS("circle", "top-right")
                    let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null
                    if (!el) {
                      el = document.createElement("style")
                      el.id = STYLE_ID
                      document.head.appendChild(el)
                    }
                    el.textContent = css

                    const transition = (document as any).startViewTransition(switchTheme)
                    transition.finished.finally(() => {
                      document.getElementById(STYLE_ID)?.remove()
                    })
                  } else {
                    switchTheme()
                  }
                }}
                value={activeTheme}
                className="grid max-w-md grid-cols-2 gap-8 pt-2"
              >
                <FormItem className="w-full">
                  <FormLabel className="w-full cursor-pointer [&:has([data-state=checked])>div]:border-primary">
                    <FormControl>
                      <RadioGroupItem value="light" className="sr-only" />
                    </FormControl>
                    <div className="items-center w-full rounded-md border-2 border-muted p-1 hover:border-accent cursor-pointer transition-colors">
                      <div className="space-y-2 rounded-sm bg-[#ecedef] p-2 pointer-events-none">
                        <div className="space-y-2 rounded-md bg-white p-2 shadow-sm">
                          <div className="h-2 w-[80px] rounded-lg bg-[#ecedef]" />
                          <div className="h-2 w-[100px] rounded-lg bg-[#ecedef]" />
                        </div>
                        <div className="flex items-center space-x-2 rounded-md bg-white p-2 shadow-sm">
                          <div className="h-4 w-4 rounded-full bg-[#ecedef]" />
                          <div className="h-2 w-[100px] rounded-lg bg-[#ecedef]" />
                        </div>
                        <div className="flex items-center space-x-2 rounded-md bg-white p-2 shadow-sm">
                          <div className="h-4 w-4 rounded-full bg-[#ecedef]" />
                          <div className="h-2 w-[100px] rounded-lg bg-[#ecedef]" />
                        </div>
                      </div>
                    </div>
                    <span className="block w-full p-2 text-center font-normal cursor-pointer">
                      Light
                    </span>
                  </FormLabel>
                </FormItem>
                <FormItem className="w-full">
                  <FormLabel className="w-full cursor-pointer [&:has([data-state=checked])>div]:border-primary">
                    <FormControl>
                      <RadioGroupItem value="dark" className="sr-only" />
                    </FormControl>
                    <div className="items-center w-full rounded-md border-2 border-muted bg-popover p-1 hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors">
                      <div className="space-y-2 rounded-sm bg-slate-950 p-2 pointer-events-none">
                        <div className="space-y-2 rounded-md bg-slate-800 p-2 shadow-sm">
                          <div className="h-2 w-[80px] rounded-lg bg-slate-400" />
                          <div className="h-2 w-[100px] rounded-lg bg-slate-400" />
                        </div>
                        <div className="flex items-center space-x-2 rounded-md bg-slate-800 p-2 shadow-sm">
                          <div className="h-4 w-4 rounded-full bg-slate-400" />
                          <div className="h-2 w-[100px] rounded-lg bg-slate-400" />
                        </div>
                        <div className="flex items-center space-x-2 rounded-md bg-slate-800 p-2 shadow-sm">
                          <div className="h-4 w-4 rounded-full bg-slate-400" />
                          <div className="h-2 w-[100px] rounded-lg bg-slate-400" />
                        </div>
                      </div>
                    </div>
                    <span className="block w-full p-2 text-center font-normal cursor-pointer">
                      Dark
                    </span>
                  </FormLabel>
                </FormItem>
              </RadioGroup>
            </FormItem>
          )}
        />

        { }
        <FormField
          control={form.control}
          name="background"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel>Backgrounds</FormLabel>
              <FormDescription>
                Choose the background style for the entire app.
              </FormDescription>
              <FormMessage />
              <RadioGroup
                onValueChange={(value) => {
                  field.onChange(value)
                  setBackground(value as typeof field.value)
                }}
                value={background}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2"
              >
                { }
                <FormItem className="w-full">
                  <FormLabel className="w-full cursor-pointer [&:has([data-state=checked])>div]:border-primary">
                    <FormControl>
                      <RadioGroupItem value="flicker" className="sr-only" />
                    </FormControl>
                    <div className="w-full rounded-md border-2 border-muted p-2 hover:border-accent cursor-pointer transition-colors">
                      <div className="h-24 w-full rounded-sm bg-slate-900 bg-[radial-gradient(circle_at_1px_1px,#444_1px,transparent_1px)] [background-size:8px_8px] dark:bg-slate-800 dark:bg-[radial-gradient(circle_at_1px_1px,#666_1px,transparent_1px)] pointer-events-none" />
                    </div>
                    <span className="block w-full p-2 text-center font-normal cursor-pointer">Flickering Grid</span>
                  </FormLabel>
                </FormItem>

                { }
                <FormItem className="w-full">
                  <FormLabel className="w-full cursor-pointer [&:has([data-state=checked])>div]:border-primary">
                    <FormControl>
                      <RadioGroupItem value="radial-vignette" className="sr-only" />
                    </FormControl>
                    <div className="w-full rounded-md border-2 border-muted p-2 hover:border-accent cursor-pointer transition-colors">
                      <div className="h-24 w-full rounded-sm bg-slate-800 bg-[radial-gradient(60%_50%_at_50%_30%,rgba(255,255,255,0.15),rgba(0,0,0,0))] pointer-events-none" />
                    </div>
                    <span className="block w-full p-2 text-center font-normal cursor-pointer">Radial Vignette</span>
                  </FormLabel>
                </FormItem>

                { }
                <FormItem className="w-full">
                  <FormLabel className="w-full cursor-pointer [&:has([data-state=checked])>div]:border-primary">
                    <FormControl>
                      <RadioGroupItem value="sunset-gradient" className="sr-only" />
                    </FormControl>
                    <div className="w-full rounded-md border-2 border-muted p-2 hover:border-accent cursor-pointer transition-colors">
                      <div className="h-24 w-full rounded-sm bg-[linear-gradient(135deg,#ff9a9e_0%,#fad0c4_55%,#fbc2eb_100%)] dark:bg-[linear-gradient(135deg,#0f0c29_0%,#302b63_50%,#24243e_100%)] pointer-events-none" />
                    </div>
                    <span className="block w-full p-2 text-center font-normal cursor-pointer">Sunset Gradient</span>
                  </FormLabel>
                </FormItem>

                { }
                <FormItem className="w-full">
                  <FormLabel className="w-full cursor-pointer [&:has([data-state=checked])>div]:border-primary">
                    <FormControl>
                      <RadioGroupItem value="solid" className="sr-only" />
                    </FormControl>
                    <div className="w-full rounded-md border-2 border-muted p-2 hover:border-accent cursor-pointer transition-colors">
                      <div className="h-24 w-full rounded-sm bg-white dark:bg-black border border-slate-200 dark:border-slate-700 pointer-events-none" />
                    </div>
                    <span className="block w-full p-2 text-center font-normal cursor-pointer">Solid</span>
                  </FormLabel>
                </FormItem>
              </RadioGroup>
            </FormItem>
          )}
        />

        <div className="space-y-1">
          <FormLabel>Profile Picture</FormLabel>
          <FormDescription>
            This is how others will see you on the site.
          </FormDescription>
          <div className="pt-2 space-y-4">
            <ProfileCard showAddMember={false} imageSrc={profileImage || undefined} />

            <div className="flex items-center gap-4">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                accept="image/*"
                className="hidden"
              />
              <Button
                type="button"
                variant="outline"
                onClick={triggerFileInput}
              >
                Change Profile Picture
              </Button>
            </div>
          </div>
        </div>

      </div>
    </Form >
  )
}
