"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { AppLogo } from "@/components/icons/app-logo";
import {
  Globe,
  Home,
  Map,
  Swords,
  Bot,
  PanelLeft,
  Settings,
  Briefcase,
} from "lucide-react";
import AIOnboardingAgent from "../ai/ai-onboarding-agent";

export default function AppSidebar() {
  const pathname = usePathname();
  const [isHelpOpen, setHelpOpen] = React.useState(false);

  return (
    <>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <AppLogo className="w-8 h-8 text-primary" />
            <span className="text-lg font-semibold font-headline">
              Dharavya
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === "/"}
                tooltip={{ children: "Home" }}
              >
                <Link href="/">
                  <Home />
                  <span>Home</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith("/explore") || pathname.startsWith("/monuments")}
                tooltip={{ children: "Explore" }}
              >
                <Link href="/explore">
                  <Map />
                  <span>Explore</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === "/game"}
                tooltip={{ children: "Game" }}
              >
                <Link href="/game">
                  <Swords />
                  <span>Game</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === "/trip-planner"}
                tooltip={{ children: "Trip Planner" }}
              >
                <Link href="/trip-planner">
                  <Briefcase />
                  <span>Trip Planner</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="space-y-2">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setHelpOpen(true)} tooltip={{children: "Help"}}>
                <Bot />
                <span>AI Guide</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <AIOnboardingAgent open={isHelpOpen} onOpenChange={setHelpOpen} />
    </>
  );
}
