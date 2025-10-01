import Link from "next/link";
import Image from "next/image";
import type { Monument } from "@/lib/monuments";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

type MonumentCardProps = {
  monument: Monument;
};

export default function MonumentCard({ monument }: MonumentCardProps) {
  return (
    <Card className="group flex flex-col overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] active-press animate-scale-in">
      <CardHeader className="p-0 overflow-hidden">
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={monument.image.url}
            alt={`Image of ${monument.name}`}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            data-ai-hint={monument.image.hint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
      </CardHeader>
      <CardContent className="flex flex-col flex-grow p-4">
        <CardTitle className="font-headline text-xl mb-2 transition-colors duration-300 group-hover:text-primary">
          {monument.name}
        </CardTitle>
        <CardDescription className="flex-grow transition-all duration-300">
          {monument.summary}
        </CardDescription>
        <Button asChild variant="link" className="self-end p-0 mt-4 group/btn transition-all duration-300 hover:gap-3">
          <Link href={`/monuments/${monument.id}`} className="flex items-center gap-2">
            <span>Explore</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
