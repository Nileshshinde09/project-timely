"use client"

import { Button } from "@/components/ui/button"
import { Clock, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

interface EmptyStateProps {
  title: string
  description: string
  buttonText: string
  href: string
}

export function EmptyState({ buttonText, description, href, title }: EmptyStateProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="relative overflow-hidden rounded-xl border border-[#1c1c1c] bg-gradient-to-br from-[#1a1a1a] to-[#101010] p-6 shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-[#6957E1]/10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-[#6957E1]/10 blur-3xl transition-all duration-500 ease-in-out"
        style={{
          transform: isHovered ? "scale(1.5) translate(-10%, 10%)" : "scale(1)",
          opacity: isHovered ? 0.15 : 0.1,
        }}
      />

      <div className="relative z-10 flex flex-col items-start text-left">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#6957E1]/10 p-2">
          <Clock className="h-6 w-6 text-[#6957E1]" />
        </div>

        <h2 className="mt-5 text-xl font-bold tracking-tight text-white">{title}</h2>

        <div className="mt-2 h-[1px] w-16 bg-gradient-to-r from-[#6957E1] to-transparent" />

        <p className="mt-3 text-sm leading-relaxed text-gray-400">{description}</p>

        <Button
          asChild
          className="mt-6 bg-[#6957E1] hover:bg-[#6957E1]/90 text-white transition-all duration-300 group"
        >
          <Link href={href} className="flex items-center">
            {buttonText}
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>

      <div className="absolute bottom-0 right-0 h-24 w-24 rounded-tl-full bg-gradient-to-tl from-[#6957E1]/5 to-transparent" />
    </div>
  )
}

