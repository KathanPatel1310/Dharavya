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
      <Sidebar className="animate-slide-in-left">
        <SidebarHeader className="animate-fade-in">
          <div className="flex items-center gap-2">
            <AppLogo className="w-8 h-8 text-primary transition-transform duration-300 hover:scale-110" />
            <span className="text-lg font-semibold font-headline">
              Dharavya
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem className="animate-slide-in-left" style={{animationDelay: '50ms'}}>
              <SidebarMenuButton
                asChild
                isActive={pathname === "/"}
                tooltip={{ children: "Home" }}
                className="active-press"
              >
                <Link href="/">
                  <Home className="transition-transform duration-200 group-hover:scale-110" />
                  <span>Home</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem className="animate-slide-in-left" style={{animationDelay: '100ms'}}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith("/explore") || pathname.startsWith("/monuments")}
                tooltip={{ children: "Explore" }}
                className="active-press"
              >
                <Link href="/explore">
                  <Map className="transition-transform duration-200 group-hover:scale-110" />
                  <span>Explore</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem className="animate-slide-in-left" style={{animationDelay: '150ms'}}>
              <SidebarMenuButton
                asChild
                isActive={pathname === "/game"}
                tooltip={{ children: "Game" }}
                className="active-press"
              >
                <Link href="/game">
                  <Swords className="transition-transform duration-200 group-hover:scale-110" />
                  <span>Game</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem className="animate-slide-in-left" style={{animationDelay: '200ms'}}>
              <SidebarMenuButton
                asChild
                isActive={pathname === "/trip-planner"}
                tooltip={{ children: "Trip Planner" }}
                className="active-press"
              >
                <Link href="/trip-planner">
                  <Briefcase className="transition-transform duration-200 group-hover:scale-110" />
                  <span>Trip Planner</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="space-y-2 animate-fade-in" style={{animationDelay: '250ms'}}>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setHelpOpen(true)} tooltip={{children: "Help"}} className="active-press">
                <Bot className="transition-transform duration-200 group-hover:scale-110" />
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
