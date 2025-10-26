"use client";

import {
  ClipboardList,
  FileOutput,
  HeartPulse,
  History,
  LayoutDashboard,
  Settings,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/dashboard/patients", icon: Users, label: "Patients" },
  { href: "/dashboard/observations", icon: HeartPulse, label: "Observations" },
  { href: "/dashboard/encounters", icon: ClipboardList, label: "Encounters" },
  { href: "/dashboard/audit-logs", icon: History, label: "Audit Logs" },
  { href: "/dashboard/data-export", icon: FileOutput, label: "Data Export" },
];

export function NavMenu({ isCollapsed }: { isCollapsed: boolean }) {
  const pathname = usePathname();

  if (isCollapsed) {
    return (
      <TooltipProvider>
        <nav className="grid gap-1 p-2">
          {navItems.map((item) => (
            <Tooltip key={item.href} delayDuration={0}>
              <TooltipTrigger asChild>
                <Link
                  href={item.href}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8",
                    { "bg-accent text-accent-foreground": pathname === item.href }
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="sr-only">{item.label}</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">{item.label}</TooltipContent>
            </Tooltip>
          ))}
        </nav>
      </TooltipProvider>
    );
  }

  return (
    <nav className="grid items-start px-2 text-sm font-medium">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
            { "bg-muted text-primary": pathname === item.href }
          )}
        >
          <item.icon className="h-4 w-4" />
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function SettingsNav({ isCollapsed }: { isCollapsed: boolean }) {
    const pathname = usePathname();
    const item = { href: "#", icon: Settings, label: "Settings" };
    if (isCollapsed) {
        return (
            <TooltipProvider>
                <nav className="mt-auto grid gap-1 p-2">
                     <Tooltip delayDuration={0}>
                        <TooltipTrigger asChild>
                            <Link
                            href={item.href}
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
                            >
                            <item.icon className="h-5 w-5" />
                            <span className="sr-only">{item.label}</span>
                            </Link>
                        </TooltipTrigger>
                        <TooltipContent side="right">{item.label}</TooltipContent>
                    </Tooltip>
                </nav>
            </TooltipProvider>
        )
    }

    return (
         <nav className="mt-auto grid items-start px-2 text-sm font-medium">
            <Link
                href={item.href}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
            >
                <item.icon className="h-4 w-4" />
                {item.label}
            </Link>
        </nav>
    )

}
