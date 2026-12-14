import { Cpu, Fingerprint, Pencil, Settings2, Sparkles, Zap, type LucideIcon } from "lucide-react"
import { motion } from "framer-motion"
import { CardDeal, type DealCard } from "@/components/ui/card-deal"

type FeatureItem = {
  icon: LucideIcon
  accentClass: string
  title: string
  description: string
}

const features: FeatureItem[] = [
  {
    icon: Zap,
    accentClass: "[--card-accent:#2563eb] dark:[--card-accent:#60a5fa]",
    title: "Instant Answers",
    description: "Get explanations sourced directly from professors' notes, slides, and textbooks in seconds.",
  },
  {
    icon: Cpu,
    accentClass: "[--card-accent:#9333ea] dark:[--card-accent:#c084fc]",
    title: "Faculty-Validated Content",
    description: "All answers are cross-checked with university materials to ensure accuracy.",
  },
  {
    icon: Fingerprint,
    accentClass: "[--card-accent:#059669] dark:[--card-accent:#34d399]",
    title: "Privacy-First Design",
    description: "No personal data collection. Your queries and history remain confidential.",
  },
  {
    icon: Pencil,
    accentClass: "[--card-accent:#d97706] dark:[--card-accent:#fbbf24]",
    title: "Multilingual Support",
    description: "Ask questions in English, Hindi, Telugu, or Tamil for seamless understanding.",
  },
  {
    icon: Settings2,
    accentClass: "[--card-accent:#db2777] dark:[--card-accent:#f472b6]",
    title: "Exam Prep Tools",
    description: "Access interactive past papers and quizzes to test your knowledge.",
  },
  {
    icon: Sparkles,
    accentClass: "[--card-accent:#4f46e5] dark:[--card-accent:#818cf8]",
    title: "Open-Source Ecosystem",
    description: "Built with free, customizable tools like LangChain and Mistral-7B for transparency and scalability.",
  },
]

const cards: DealCard[] = features.map((feature) => {
  const Icon = feature.icon
  return {
    label: `${feature.title}: ${feature.description}`,
    content: (
      <div
        className="flex h-full w-full flex-col border"
        style={{
          borderRadius: "var(--radius)",
          padding: "7.5cqw",
          backgroundColor: "var(--deal-bg, var(--card-deal-bg))",
          borderColor: "var(--deal-border, var(--card-deal-border))",
          color: "var(--deal-ink, var(--card-deal-ink))",
        }}
      >
        <div
          className={`inline-flex shrink-0 items-center justify-center border ${feature.accentClass}`}
          style={{
            width: "12.5cqw",
            height: "12.5cqw",
            borderRadius: "3.4cqw",
            backgroundColor:
              "var(--deal-icon-bg, color-mix(in srgb, var(--card-accent) 12%, transparent))",
            borderColor:
              "var(--deal-icon-border, color-mix(in srgb, var(--card-accent) 22%, transparent))",
            color: "var(--deal-icon, var(--card-accent))",
          }}
        >
          <Icon style={{ width: "5.8cqw", height: "5.8cqw" }} />
        </div>

        <h3
          className="font-semibold tracking-tight"
          style={{
            marginTop: "6.5cqw",
            fontSize: "5.5cqw",
            lineHeight: 1.25,
          }}
        >
          {feature.title}
        </h3>

        <p
          style={{
            marginTop: "3.2cqw",
            fontSize: "4.2cqw",
            lineHeight: 1.55,
            color: "var(--deal-mute, var(--card-deal-mute))",
          }}
        >
          {feature.description}
        </p>
      </div>
    ),
  }
})

export default function Features() {
  return (
    <div id="features" className="relative">
      <div className="pt-16 pb-8 md:pt-24 md:pb-12 mx-auto max-w-6xl px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
          className="mx-auto max-w-3xl text-center space-y-6"
        >
          <h2 className="text-balance text-4xl font-semibold lg:text-5xl leading-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-muted-foreground">
            The Foundation for academic excellence and student success
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
            ENGGBOT is evolving to be more than just a chatbot. It supports an entire ecosystem — from course materials to AI-driven tools, empowering students and educators to achieve their academic goals.
          </p>
        </motion.div>
      </div>

      <CardDeal
        cards={cards}
        columns={3}
        aspect={0.76}
        radius={24}
        length={3.6}
        headroom={0.12}
        footroom={0.1}
      />
    </div>
  )
}