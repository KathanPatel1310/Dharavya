"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

type StoredReview = {
  name: string;
  rating: number; // 1-5
  title?: string;
  comment: string;
  createdAt: number;
};

// Pre-seeded community reviews for popular monuments
const SEED_REVIEWS: Record<string, StoredReview[]> = {
  "taj-mahal": [
    { name: "Aarav", rating: 5, comment: "Breathtaking symmetry and detail. A must-see!", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 90 },
    { name: "Meera", rating: 5, comment: "Even more stunning at sunrise.", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 80 },
    { name: "Daniel", rating: 4, comment: "Crowded but absolutely worth it.", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 70 },
    { name: "Priya", rating: 5, comment: "Architecture that feels timeless.", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 65 },
    { name: "Yusuf", rating: 5, comment: "Impeccable craftsmanship everywhere you look.", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 60 },
    { name: "Irene", rating: 4, comment: "Loved the gardens and reflections.", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 50 },
    { name: "Rahul", rating: 5, comment: "Photos don’t do it justice.", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 40 },
    { name: "Liam", rating: 5, comment: "An unforgettable experience.", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 30 },
  ],
  "charminar": [
    { name: "Ananya", rating: 5, comment: "Vibrant area and beautiful monument.", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 54 },
    { name: "Zaid", rating: 4, comment: "Great views from the top.", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 47 },
    { name: "Omar", rating: 5, comment: "Iconic Hyderabad landmark.", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 33 },
    { name: "Kim", rating: 4, comment: "Busy bazaar adds charm.", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 21 },
  ],
  "lotus-temple": [
    { name: "Sonia", rating: 5, comment: "Serene and stunning design.", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 66 },
    { name: "Peter", rating: 4, comment: "Peaceful atmosphere.", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 44 },
    { name: "Harsh", rating: 5, comment: "Architecture is mesmerizing.", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 18 },
  ],
  "qutub-minar": [
    { name: "Neha", rating: 5, comment: "Towering masterpiece with rich history.", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 58 },
    { name: "Arun", rating: 4, comment: "Impressive carvings and complex.", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 36 },
    { name: "Marta", rating: 5, comment: "Loved the iron pillar too!", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 12 },
  ],
};

function useLocalReviews(monumentId: string) {
  const key = `reviews_${monumentId}`;
  const [reviews, setReviews] = React.useState<StoredReview[]>([]);
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  React.useEffect(() => {
    if (!isClient) return;
    
    try {
      const raw = localStorage.getItem(key);
      let parsed: StoredReview[] = raw ? JSON.parse(raw) : [];
      if ((!parsed || parsed.length === 0) && SEED_REVIEWS[monumentId]) {
        parsed = SEED_REVIEWS[monumentId];
        localStorage.setItem(key, JSON.stringify(parsed));
      }
      setReviews(parsed);
    } catch (error) {
      console.error('Error loading reviews:', error);
      // Fallback to seed reviews if localStorage fails
      if (SEED_REVIEWS[monumentId]) {
        setReviews(SEED_REVIEWS[monumentId]);
      } else {
        setReviews([]);
      }
    }
  }, [key, monumentId, isClient]);

  const addReview = (r: StoredReview) => {
    setReviews(prev => {
      const next = [r, ...prev].slice(0, 200);
      if (isClient) {
        try { 
          localStorage.setItem(key, JSON.stringify(next)); 
        } catch (error) {
          console.error('Error saving review:', error);
        }
      }
      return next;
    });
  };

  return { reviews, addReview };
}

function Stars({ value, onChange }: { value: number; onChange?: (v: number) => void }) {
  return (
    <div className="flex items-center gap-1">
      {[1,2,3,4,5].map((i) => (
        <button
          key={i}
          type="button"
          className="p-0.5"
          onClick={() => onChange?.(i)}
          aria-label={`Rate ${i} stars`}
        >
          <Star className={`h-5 w-5 ${i <= value ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
        </button>
      ))}
    </div>
  );
}

export default function MonumentReviews({ monumentId }: { monumentId: string }) {
  const { reviews, addReview } = useLocalReviews(monumentId);

  const [name, setName] = React.useState("");
  const [comment, setComment] = React.useState("");
  const [title, setTitle] = React.useState("");
  const [rating, setRating] = React.useState(5);
  const [showForm, setShowForm] = React.useState(false);
  const [visibleCount, setVisibleCount] = React.useState(5);
  const avg = reviews.length ? (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length) : 0;
  const counts = [1,2,3,4,5].reduce((acc, star) => {
    acc[star] = reviews.filter(r => r.rating === star).length;
    return acc;
  }, {} as Record<number, number>);
  const total = reviews.length || 1;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    addReview({ name: name.trim(), title: title.trim() || undefined, comment: comment.trim(), rating, createdAt: Date.now() });
    setName("");
    setComment("");
    setTitle("");
    setRating(5);
    setShowForm(false);
  };

  return (
    <div className="mt-12">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl">Reviews & Ratings</CardTitle>
            <div className="flex items-center gap-2 text-sm text-muted-foreground" data-no-translate="true">
              <Stars value={Math.round(avg)} />
              <span>{avg ? avg.toFixed(1) : '0.0'} ({reviews.length})</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Rating summary in Play Store style */}
          <div className="grid md:grid-cols-3 gap-6 items-center" data-no-translate="true">
            <div className="flex flex-col items-center justify-center p-4 rounded-lg border">
              <div className="text-5xl font-bold leading-none">{avg ? avg.toFixed(1) : '0.0'}</div>
              <div className="flex items-center gap-2 mt-1">
                <Stars value={Math.round(avg)} />
                <span className="text-sm text-muted-foreground">{reviews.length} ratings</span>
              </div>
            </div>
            <div className="md:col-span-2 space-y-2">
              {[5,4,3,2,1].map(star => {
                const count = counts[star] || 0;
                const pct = Math.round((count / total) * 100);
                return (
                  <div key={star} className="flex items-center gap-3">
                    <div className="w-12 text-sm font-medium">{star}★</div>
                    <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                      <div className="h-full bg-primary" style={{width: `${pct}%`}} />
                    </div>
                    <div className="w-10 text-right text-xs text-muted-foreground">{pct}%</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA to add a rating */}
          <div className="flex justify-end">
            <Button variant="outline" className="hover-lift" onClick={() => setShowForm(true)}>Write a review</Button>
          </div>

          <div className="space-y-4">
            {reviews.slice(0, visibleCount).map((r, idx) => (
              <div key={idx} className="rounded-lg border p-4">
                <div className="flex items-start gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>{(r.name || 'U').slice(0,1).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <div className="font-medium" data-no-translate="true">{r.name}</div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground" data-no-translate="true">
                        <Stars value={r.rating} />
                        <span>{new Date(r.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    {r.title && <div className="text-sm font-medium mb-1">{r.title}</div>}
                    <p className="text-sm leading-relaxed">{r.comment}</p>
                  </div>
                </div>
              </div>
            ))}
            {reviews.length === 0 && (
              <p className="text-sm text-muted-foreground">No reviews yet. Be the first to share your thoughts!</p>
            )}
            {visibleCount < reviews.length && (
              <div className="flex justify-center pt-2">
                <Button variant="ghost" onClick={() => setVisibleCount(c => c + 5)}>Load more</Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Write a review</DialogTitle>
            <DialogDescription>Share your rating and experience to help other visitors.</DialogDescription>
          </DialogHeader>
          <form onSubmit={submit} className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm text-muted-foreground">Your rating</label>
              <Stars value={rating} onChange={setRating} />
            </div>
            <Input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
            <Input placeholder="Review title (optional)" value={title} onChange={(e) => setTitle(e.target.value)} />
            <Textarea placeholder="Share your experience..." value={comment} onChange={(e) => setComment(e.target.value)} />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button type="submit" className="hover-lift">Submit review</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}


