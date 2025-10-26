"use client";

import { useState } from "react";
import Link from "next/link";
import { PanelLeft, PanelRight } from "lucide-react";

import { Logo } from "@/components/logo";
import { NavMenu, SettingsNav } from "@/components/dashboard/nav-menu";
import { Header } from "@/components/dashboard/header";
import { Button } from "@/components/ui/button";
import { TooltipProvider } from "@/components/ui/tooltip";


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Note: In a real app, this state would be managed globally (e.g., via context or cookies)
  // For this example, we use simple component state.
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <aside className={
          "fixed inset-y-0 left-0 z-10 flex-col border-r bg-background transition-all duration-300 ease-in-out " + 
          (isCollapsed ? "w-16" : "w-60")
        }>
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6 relative">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
            <Logo />
            {!isCollapsed && <span className="">Sovereign EHR</span>}
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="absolute -right-12 top-2 rounded-full"
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            {isCollapsed ? <PanelRight className="h-5 w-5" /> : <PanelLeft className="h-5 w-5" />}
          </Button>
        </div>
        <div className="flex-1">
          <TooltipProvider>
            <NavMenu isCollapsed={isCollapsed} />
          </TooltipProvider>
        </div>
        <div className="mt-auto p-4">
           <TooltipProvider>
            <SettingsNav isCollapsed={isCollapsed} />
          </TooltipProvider>
        </div>
      </aside>
      <div className={
        "flex flex-col transition-all duration-300 ease-in-out " + 
        (isCollapsed ? "pl-16" : "pl-60")
        }>
        <Header />
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
