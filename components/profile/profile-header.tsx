"use client"
import { ArrowLeft, LucideLayoutDashboard } from "lucide-react"
import Link from "next/link"
import { Button } from "../ui/button"
import { ModeToggle } from "../ui/toggle-mode"
import { useRouter } from "next/navigation"
export default function ProfileHeader() {
  const router=useRouter()
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-2">
        <Link
          href="/"
          className="flex items-center gap-2 text-[#6957E1] hover:text-[#8575e9] transition-colors"
        >
          <ArrowLeft size={18} />
          <span>Back to Home</span>
        </Link>
      </div>
      <div className="flex items-center gap-2">
        <ModeToggle className="text-appPurple"/>
        <Button
        onClick={()=>router.push("/dashboard")}
          className="dark:bg-appBlack bg-appWhite border border-border hover:bg-muted  flex items-center gap-2 text-[#6957E1] hover:text-[#8575e9] transition-colors"
        >
          <LucideLayoutDashboard size={18} />
          <span>Dashboard</span>
        </Button>
      </div>
      
    </div>
  )
}

