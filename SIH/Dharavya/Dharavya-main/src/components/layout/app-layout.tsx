"use client";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "./sidebar";
import CulturalChatbot from "../ai/cultural-chatbot";
import { Button } from "@/components/ui/button";
import { useTranslate } from "@/hooks/use-translate";
import { usePathname } from "next/navigation";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LANGUAGE_OPTIONS } from "@/lib/languages";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { translatePage, restoreOriginal, isTranslating, currentLang } = useTranslate();
  const pathname = usePathname();
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1 min-h-screen">
        {/* Mobile Menu Trigger */}
        <div className="fixed top-4 left-4 z-40 md:hidden animate-scale-in">
          <SidebarTrigger className="backdrop-blur-md bg-background/70 shadow-sm hover:shadow-md active-press transition-all duration-300 hover:scale-105" />
        </div>
        <div key={pathname} className="animate-page-in will-change-transform">
          {children}
        </div>
      </main>
      <div className="fixed top-4 right-4 z-40 flex gap-2 items-center animate-slide-in-right">
        <Select onValueChange={(v) => translatePage(v)}>
          <SelectTrigger className="w-[140px] md:w-[180px] backdrop-blur-md bg-background/70 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:scale-105 active-press">
            <SelectValue placeholder={currentLang ? `${currentLang.toUpperCase()}` : 'Translate'} />
          </SelectTrigger>
          <SelectContent className="max-h-72 overflow-auto animate-scale-in">
            {LANGUAGE_OPTIONS.map(lang => (
              <SelectItem 
                key={lang.code} 
                value={lang.code}
                className="transition-all duration-200 hover:bg-primary/10 cursor-pointer"
              >
                {lang.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {currentLang && (
          <Button
            variant="ghost"
            size="sm"
            onClick={restoreOriginal}
            disabled={isTranslating}
            className="transition-all duration-300 hover:-translate-y-1 hover:scale-105 active-press hover:bg-primary/10"
          >
            Original
          </Button>
        )}
      </div>
      <CulturalChatbot />
    </SidebarProvider>
  );
}
