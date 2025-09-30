"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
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
        <div key={pathname} className="animate-page-in will-change-transform">
          {children}
        </div>
      </main>
      <div className="fixed top-4 right-4 z-40 flex gap-2 items-center">
        <Select onValueChange={(v) => translatePage(v)}>
          <SelectTrigger className="w-[200px] backdrop-blur-md bg-background/70 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
            <SelectValue placeholder={currentLang ? `Language: ${currentLang}` : 'Translate website'} />
          </SelectTrigger>
          <SelectContent className="max-h-72 overflow-auto">
            {LANGUAGE_OPTIONS.map(lang => (
              <SelectItem key={lang.code} value={lang.code}>{lang.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {currentLang && (
          <Button
            variant="ghost"
            size="sm"
            onClick={restoreOriginal}
            disabled={isTranslating}
            className="transition-all duration-300 hover:-translate-y-0.5"
          >
            Original
          </Button>
        )}
      </div>
      <CulturalChatbot />
    </SidebarProvider>
  );
}
