import AppLayout from "@/components/layout/app-layout";
import { monuments } from "@/lib/monuments";
import MonumentCard from "@/components/monument-card";

export default function ExplorePage() {
  return (
    <AppLayout>
      <div className="flex-1 space-y-6 p-4 md:p-8 pt-6">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight font-headline">Explore</h1>
        <p className="text-muted-foreground">Browse iconic monuments and dive into their stories.</p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {monuments.map((monument) => (
            <MonumentCard key={monument.id} monument={monument} />
          ))}
        </div>
      </div>
    </AppLayout>
  );
}


