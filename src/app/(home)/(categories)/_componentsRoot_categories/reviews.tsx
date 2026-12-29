"use client";

import React from "react";
import { format } from "date-fns";
import { MessageSquareText } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useGetHotelReviews } from "@/services/hotel/querys";

export type CompanyType = "hotel" | "cab" | "bike" | "adventure" | "tour";

interface ReviewBreakdown {
  facilities?: number;
  cleanliness?: number;
  services?: number;
  comfort?: number;
  location?: number;
}

interface ReviewItem {
  _id: string;
  isDemo?: boolean;
  rating: number;
  comment?: string;
  createdAt?: string;
  userId?: {
    firstName?: string;
    lastName?: string;
    avatar?: string;
  };
  breakdown?: ReviewBreakdown;
  vendorReply?: {
    message?: string;
  };
}

interface ReviewsSummary {
  averageRating?: number;
  totalReviews?: number;
  breakdown?: ReviewBreakdown;
}

interface ReviewsMainProps {
  companyId: string;
  CompanyType: CompanyType;
}

const CATEGORIES: ReadonlyArray<{ key: keyof ReviewBreakdown; label: string }> = [
  { key: "cleanliness", label: "Cleanliness" },
  { key: "comfort", label: "Comfort" },
  { key: "location", label: "Location" },
  { key: "facilities", label: "Facilities" },
  { key: "services", label: "Service" },
];

const IS_DEV_PREVIEW = process.env.NODE_ENV === "development";

// Local development UI preview fixture only (stripped in production builds).
const DEMO_HOTEL_REVIEWS: ReviewItem[] = [
  {
    _id: "demo-review-1",
    isDemo: true,
    rating: 5,
    comment:
      "Room matched the listing photos accurately, linens were clean, and check-in took under five minutes despite a late evening arrival.",
    createdAt: "2026-12-10T10:00:00.000Z",
    userId: { firstName: "Demo", lastName: "Guest 1" },
    breakdown: { facilities: 5, cleanliness: 5, services: 5, comfort: 5, location: 5 },
    vendorReply: {
      message: "Thank you for staying with us. We are glad check-in was straightforward.",
    },
  },
  {
    _id: "demo-review-2",
    isDemo: true,
    rating: 4,
    comment:
      "Well-kept rooms and responsive front desk staff. Breakfast opens at 8:00 AM, which felt slightly late for an early checkout.",
    createdAt: "2026-12-06T12:30:00.000Z",
    userId: { firstName: "Demo", lastName: "Guest 2" },
    breakdown: { facilities: 4, cleanliness: 4, services: 4, comfort: 4, location: 5 },
    vendorReply: {
      message: "Thanks for noting the breakfast timing — we pack early takeaway options on request.",
    },
  },
  {
    _id: "demo-review-3",
    isDemo: true,
    rating: 3,
    comment:
      "Reasonable option for a single-night stopover. Street noise was noticeable before 10 PM and Wi-Fi slowed down during peak evening hours.",
    createdAt: "2026-12-01T08:15:00.000Z",
    userId: { firstName: "Demo", lastName: "Guest 3" },
    breakdown: { facilities: 3, cleanliness: 3, services: 4, comfort: 3, location: 4 },
    vendorReply: {
      message: "Thank you for flagging the Wi-Fi fluctuation; our line upgrade is scheduled.",
    },
  },
  {
    _id: "demo-review-4",
    isDemo: true,
    rating: 4,
    comment:
      "Quiet rooms on the upper floor with consistent hot water. Parking works fine for hatchbacks but larger SUVs need tight maneuvering.",
    createdAt: "2026-11-26T16:45:00.000Z",
    userId: { firstName: "Demo", lastName: "Guest 4" },
    breakdown: { facilities: 4, cleanliness: 5, services: 4, comfort: 4, location: 3 },
  },
  {
    _id: "demo-review-5",
    isDemo: true,
    rating: 2,
    comment:
      "Housekeeping missed restocking towels on day two and the bedside socket was loose. Staff fixed both once reported.",
    createdAt: "2026-11-20T09:20:00.000Z",
    userId: { firstName: "Demo", lastName: "Guest 5" },
    breakdown: { facilities: 2, cleanliness: 2, services: 3, comfort: 2, location: 3 },
    vendorReply: {
      message: "We apologize for the oversight and have logged both items with maintenance and housekeeping.",
    },
  },
  {
    _id: "demo-review-6",
    isDemo: true,
    rating: 5,
    comment:
      "Straightforward booking flow, clear directions from the station, and a firm, comfortable mattress. Would book again for work travel.",
    createdAt: "2026-11-15T18:10:00.000Z",
    userId: { firstName: "Demo", lastName: "Guest 6" },
    breakdown: { facilities: 5, cleanliness: 5, services: 5, comfort: 4, location: 5 },
    vendorReply: {
      message: "Glad the stay worked well for your trip. Look forward to hosting you again.",
    },
  },
];

function getRatingLabel(score: number): string {
  if (score >= 4.5) return "Exceptional";
  if (score >= 4.0) return "Very good";
  if (score >= 3.0) return "Good";
  if (score >= 2.0) return "Fair";
  if (score > 0) return "Needs work";
  return "No ratings yet";
}

function getGuestName(comment: ReviewItem): string {
  const first = comment.userId?.firstName?.trim() || "";
  const last = comment.userId?.lastName?.trim() || "";
  return `${first} ${last}`.trim() || "Verified guest";
}

function getInitials(name: string): string {
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "G";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const ReviewsMain = ({ companyId, CompanyType }: ReviewsMainProps) => {
  const { data: response, isLoading } = useGetHotelReviews(
    companyId || "",
    CompanyType,
  );
  if (!companyId) return null;

  if (isLoading) return <ReviewsSkeleton />;

  const fetchedComments: ReviewItem[] = response?.data?.reviews || [];
  const showDemoReviews = IS_DEV_PREVIEW && CompanyType === "hotel";
  const comments: ReviewItem[] = showDemoReviews
    ? [...fetchedComments, ...DEMO_HOTEL_REVIEWS]
    : fetchedComments;
  const summary: ReviewsSummary = response?.data?.summary || {};
  const averageRating = Number(summary.averageRating) || 0;
  const totalReviews = Number(summary.totalReviews) || 0;

  return (
    <section aria-labelledby="guest-reviews-heading" className="w-full">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
        <div className="flex flex-wrap items-center gap-3">
          <h3
            id="guest-reviews-heading"
            className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
          >
            Guest reviews
          </h3>
          {showDemoReviews && (
            <span className="inline-flex items-center rounded border border-border bg-muted/60 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
              Dev preview · Demo Reviews
            </span>
          )}
        </div>
        <span className="text-xs text-muted-foreground tabular-nums">
          {totalReviews} {totalReviews === 1 ? "verified review" : "verified reviews"}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left summary column */}
        <aside className="lg:col-span-4">
          <div className="space-y-6 rounded-lg border border-border bg-card p-5 lg:sticky lg:top-24">
            <div className="flex items-end justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="text-4xl font-semibold leading-none tracking-tight text-foreground tabular-nums">
                  {averageRating > 0 ? averageRating.toFixed(1) : "—"}
                </p>
                <p className="mt-1.5 text-sm font-medium text-foreground">
                  {getRatingLabel(averageRating)}
                </p>
              </div>
              <p className="text-right text-xs leading-4 text-muted-foreground tabular-nums">
                Out of 5.0
                <br />
                {totalReviews} {totalReviews === 1 ? "stay" : "stays"}
              </p>
            </div>

            <RatingDistribution comments={fetchedComments} />

            <CategoryBreakdown breakdown={summary.breakdown} />
          </div>
        </aside>

        {/* Right editorial review stream */}
        <div className="lg:col-span-8">
          {showDemoReviews && (
            <div className="mb-4 rounded-lg border border-border bg-muted/40 px-4 py-2.5 text-xs leading-5 text-muted-foreground">
              Showing local development sample entries labeled{" "}
              <span className="font-medium text-foreground">Demo Review</span>.
              They are excluded from the verified score above and stripped from
              production builds.
            </div>
          )}

          <ReviewsList comments={comments} />
        </div>
      </div>
    </section>
  );
};

function RatingDistribution({ comments }: { comments: ReviewItem[] }) {
  const counts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  for (const r of comments) {
    const bucket = Math.round(Number(r.rating));
    if (counts[bucket] !== undefined) counts[bucket] += 1;
  }
  const total = comments.length;

  return (
    <div className="space-y-2">
      <h4 className="text-xs font-medium text-muted-foreground">
        Score distribution
      </h4>
      <div className="space-y-1.5">
        {[5, 4, 3, 2, 1].map((star) => {
          const count = counts[star];
          const pct = total > 0 ? Math.round((count / total) * 100) : 0;
          return (
            <div
              key={star}
              className="grid grid-cols-[18px_1fr_32px] items-center gap-2 text-xs"
            >
              <span className="font-medium text-foreground tabular-nums">
                {star}
              </span>
              <div className="h-1.5 w-full overflow-hidden rounded-sm bg-muted">
                <div
                  className="h-full rounded-sm bg-primary transition-[width] duration-200"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-right text-muted-foreground tabular-nums">
                {count}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CategoryBreakdown({ breakdown }: { breakdown?: ReviewBreakdown }) {
  return (
    <div className="border-t border-border pt-4">
      <h4 className="mb-2 text-xs font-medium text-muted-foreground">
        Category averages
      </h4>
      <dl className="divide-y divide-border/70">
        {CATEGORIES.map(({ key, label }) => {
          const raw = Number(breakdown?.[key]) || 0;
          return (
            <div
              key={key}
              className="flex items-center justify-between py-2 text-xs"
            >
              <dt className="text-foreground/85">{label}</dt>
              <dd className="font-medium text-foreground tabular-nums">
                {raw > 0 ? raw.toFixed(1) : "—"}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

export const ReviewsRanges = ({
  comments = [],
  breakdown,
}: {
  comments: ReviewItem[];
  averageRating?: number;
  breakdown?: ReviewBreakdown;
}) => (
  <div className="space-y-6 rounded-lg border border-border bg-card p-5">
    <RatingDistribution comments={comments} />
    <CategoryBreakdown breakdown={breakdown} />
  </div>
);

function ReviewsList({ comments }: { comments: ReviewItem[] }) {
  const visibleComments = comments.slice(0, 6);

  if (comments.length === 0) {
    return (
      <div className="flex flex-col items-start gap-2 rounded-lg border border-dashed border-border bg-card px-6 py-10">
        <MessageSquareText className="h-5 w-5 text-muted-foreground" />
        <p className="text-sm font-medium text-foreground">
          No verified guest reviews yet
        </p>
        <p className="max-w-md text-xs leading-5 text-muted-foreground">
          Feedback appears here after guests complete a stay and submit their
          rating.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="divide-y divide-border rounded-lg border border-border bg-card">
        {visibleComments.map((comment) => (
          <ReviewEntry key={comment._id} comment={comment} />
        ))}
      </div>

      {comments.length > 6 && (
        <div className="mt-4">
          <MoreReviewsSideSheet
            comments={comments}
            trigger={
              <Button
                variant="outline"
                size="sm"
                className="rounded-md font-medium transition-colors duration-150"
              >
                View all {comments.length} reviews
              </Button>
            }
          />
        </div>
      )}
    </div>
  );
}

function ReviewEntry({ comment }: { comment: ReviewItem }) {
  const name = getGuestName(comment);
  const formattedDate = comment.createdAt
    ? format(new Date(comment.createdAt), "d MMM yyyy")
    : "";
  const score = Number(comment.rating) || 0;

  return (
    <article className="px-5 py-5 transition-colors duration-150 hover:bg-muted/25">
      <header className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar className="h-9 w-9 shrink-0 border border-border">
            <AvatarImage
              src={
                comment.userId?.avatar ||
                `https://api.dicebear.com/10.x/initials/svg?seed=${encodeURIComponent(name)}`
              }
              alt={name}
            />
            <AvatarFallback className="bg-muted text-xs font-medium text-foreground">
              {getInitials(name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="truncate text-sm font-medium text-foreground">
                {name}
              </p>
              {comment.isDemo && (
                <span className="inline-flex items-center rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                  Demo Review
                </span>
              )}
            </div>
            {formattedDate && (
              <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
                {formattedDate}
              </p>
            )}
          </div>
        </div>

        <span className="shrink-0 rounded-md border border-border bg-background px-2 py-1 text-xs font-semibold text-foreground tabular-nums">
          {score.toFixed(1)}
          <span className="font-normal text-muted-foreground"> / 5</span>
        </span>
      </header>

      <p className="mt-3 max-w-[68ch] text-sm leading-6 text-foreground/90">
        {comment.comment?.trim() || "No written comment provided."}
      </p>

      {comment.breakdown && (
        <dl className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {CATEGORIES.map(({ key, label }) => {
            const val = Number(comment.breakdown?.[key]) || 0;
            if (val <= 0) return null;
            return (
              <div key={key} className="inline-flex items-center gap-1">
                <dt>{label}</dt>
                <dd className="font-medium text-foreground tabular-nums">
                  {val.toFixed(0)}
                </dd>
              </div>
            );
          })}
        </dl>
      )}

      {comment.vendorReply?.message && (
        <div className="mt-4 border-l-2 border-primary/50 pl-3.5">
          <p className="text-[11px] font-medium text-foreground">
            {comment.isDemo ? "Demo Reply" : "Property response"}
          </p>
          <p className="mt-1 max-w-[64ch] text-xs leading-5 text-muted-foreground">
            {comment.vendorReply.message}
          </p>
        </div>
      )}
    </article>
  );
}

export function MoreReviewsSideSheet({
  comments,
  trigger,
}: {
  comments: ReviewItem[];
  trigger: React.ReactNode;
}) {
  return (
    <Sheet>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 p-0 sm:max-w-lg"
      >
        <SheetHeader className="border-b border-border px-6 py-4">
          <SheetTitle className="text-base font-semibold tracking-tight">
            All reviews
          </SheetTitle>
          <SheetDescription className="text-xs text-muted-foreground tabular-nums">
            {comments.length} {comments.length === 1 ? "entry" : "entries"}
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto divide-y divide-border">
          {comments.map((comment) => (
            <ReviewEntry key={comment._id} comment={comment} />
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}

function ReviewsSkeleton() {
  return (
    <section aria-busy="true" className="w-full animate-pulse">
      <div className="mb-6 flex items-baseline justify-between border-b border-border pb-4">
        <div className="h-7 w-36 rounded bg-muted" />
        <div className="h-4 w-24 rounded bg-muted" />
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="h-80 rounded-lg border border-border bg-card p-5 space-y-5">
            <div className="h-12 w-24 rounded bg-muted" />
            <div className="space-y-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="h-2.5 w-full rounded bg-muted" />
              ))}
            </div>
            <div className="space-y-2 pt-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="h-3 w-full rounded bg-muted" />
              ))}
            </div>
          </div>
        </div>
        <div className="lg:col-span-8 divide-y divide-border rounded-lg border border-border bg-card">
          {[0, 1, 2].map((i) => (
            <div key={i} className="p-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-muted" />
                <div className="space-y-1.5">
                  <div className="h-3.5 w-28 rounded bg-muted" />
                  <div className="h-3 w-20 rounded bg-muted" />
                </div>
              </div>
              <div className="h-3.5 w-full rounded bg-muted" />
              <div className="h-3.5 w-4/5 rounded bg-muted" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ReviewsMain;
