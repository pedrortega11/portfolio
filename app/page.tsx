"use client"

import { ServerHeroSection } from "@/components/server-hero-section"
import { ArrowRight, Code2, Brain, Wrench } from "lucide-react"
import Link from "next/link"
import resumeData from "@/data/resume-data"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/i18n"

export default function Home() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container h-full flex flex-col py-16">
        {/* Server-rendered Hero Section */}
        <ServerHeroSection />

        {/* Professional Summary Section - Enhanced */}
        <div className="mt-16 pt-16 border-t border-border/50 w-full">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
              <Code2 className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-3xl font-bold">{t.home.aboutMe}</h2>
          </div>
          <div className="space-y-8">
            {/* Main Summary - Added line breaks for better readability */}
            <div className="space-y-4 text-muted-foreground leading-relaxed text-lg max-w-none">
              {t.summary.map((paragraph, index) => (
                <p key={index} dangerouslySetInnerHTML={{ __html: paragraph }} />
              ))}
            </div>

            {/* Passion Section */}
            <div className="p-4 rounded-lg bg-primary/5 border border-primary/20 italic text-muted-foreground whitespace-pre-line">
              {t.home.passion}
            </div>

            {/* Skills Section */}
            <div className="space-y-6 pt-8 border-t border-border/50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                  <Wrench className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-3xl font-bold">{t.home.skills}</h2>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <h3 className="font-semibold">{t.home.languagesFrameworks}</h3>
                  <p className="text-muted-foreground">{resumeData.skills.languages.join(", ")}</p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold">{t.home.architecturePatterns}</h3>
                  <p className="text-muted-foreground">{resumeData.skills.architecture.join(", ")}</p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold">{t.home.cloudDevops}</h3>
                  <p className="text-muted-foreground">{resumeData.skills.cloud.join(", ")}</p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold">{t.home.dataMessaging}</h3>
                  <p className="text-muted-foreground">{resumeData.skills.data.join(", ")}</p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold">{t.home.quality}</h3>
                  <p className="text-muted-foreground">{resumeData.skills.quality.join(", ")}</p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold flex items-center gap-2">
                    <Brain className="h-4 w-4 text-primary" />
                    {t.home.aiEcosystem}
                  </h3>
                  <p className="text-muted-foreground">
                    GitHub Copilot, ChatGPT, Gemini, NotebookLM, Claude Code, Comet
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Link */}
            <div>
              <Link href="/resume" className="inline-flex items-center text-primary hover:text-primary/80 group">
                <span className="underline underline-offset-4 decoration-primary/30 group-hover:decoration-primary/60 transition-colors">
                  {t.home.viewResume}
                </span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
