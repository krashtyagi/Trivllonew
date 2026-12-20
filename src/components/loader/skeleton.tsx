"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "../ui/separator"

export function PageSkeleton() {
  return (
      <div className="min-w-full flex">
        <Card className="w-full  h-full">
      <CardHeader>
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
      </CardHeader>
      <CardContent>
        <PlaneSkeleton/>
      </CardContent>
    </Card>
      </div>
      
  )
}
export const PlaneSkeleton = ()=>{
  return (
    <div className="min-w-full flex">
        <Card className="w-full  h-full">
     <CardContent>
        <Skeleton className="aspect-video w-full" />
      </CardContent>
       </Card>
      </div>
  )
}

export function SkeletonAvatar() {
  return (
    <>
    <div className="flex w-full items-center gap-4">
      <Skeleton className="size-10 shrink-0 rounded-xl" />
      <div className="grid gap-2 w-full">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
      </div>
      
    </div>
    <Separator/></>
  )
}

export function SkeletonText() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  )
}
export function HotelsCardSkleton() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Skeleton className="aspect-video w-full" />
      <Skeleton className="h-2 w-full" />
      <Skeleton className="h-42 w-3/4" />
    </div>
  )
}

export function HeroFilterSkeleton() {
  return (
    <div className="w-full">
      {/* Mobile hero skeleton */}
      <div className="md:hidden w-full bg-muted/40 px-3 pt-3 pb-2 space-y-2.5">
        <div className="space-y-1.5">
          <Skeleton className="h-3 w-36 rounded-full" />
          <Skeleton className="h-6 w-56 rounded-lg" />
          <Skeleton className="h-3 w-64 rounded-md" />
        </div>
        <div className="flex justify-center">
          <Skeleton className="h-8 w-44 rounded-t-2xl" />
        </div>
        <div className="rounded-[22px] bg-card border border-border/60 p-3 space-y-2">
          <Skeleton className="h-10 w-full rounded-xl" />
          <div className="grid grid-cols-2 gap-1.5">
            <Skeleton className="h-10 rounded-xl" />
            <Skeleton className="h-10 rounded-xl" />
          </div>
          <Skeleton className="h-8 w-full rounded-full" />
        </div>
        <Skeleton className="h-[128px] w-full rounded-2xl" />
      </div>

      {/* Desktop hero skeleton */}
      <div className="hidden md:flex w-full min-h-[280px] items-center bg-muted/35 py-10 px-6 lg:px-8">
        <div className="w-full grid grid-cols-12 gap-4 items-center">
          <div className="col-span-12 xl:col-span-8 space-y-3">
            <div className="space-y-2">
              <Skeleton className="h-3.5 w-64 rounded-full" />
              <Skeleton className="h-9 w-96 rounded-xl" />
              <Skeleton className="h-4 w-[30rem] max-w-full rounded-md" />
            </div>
            <div className="rounded-2xl bg-card border border-border/60 p-2 shadow-sm">
              <div className="grid grid-cols-12 gap-2 items-center">
                <Skeleton className="col-span-3 h-11 rounded-xl" />
                <Skeleton className="col-span-4 h-11 rounded-xl" />
                <Skeleton className="col-span-2 h-11 rounded-xl" />
                <Skeleton className="col-span-3 h-11 rounded-xl" />
              </div>
              <div className="flex gap-4 mt-2 pt-2 border-t border-border/40">
                <Skeleton className="h-3 w-20 rounded-full" />
                <Skeleton className="h-3 w-28 rounded-full" />
                <Skeleton className="h-3 w-20 rounded-full" />
              </div>
            </div>
          </div>
          <div className="hidden xl:flex xl:col-span-4 justify-center">
            <Skeleton className="w-full max-w-sm h-[200px] rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  )
}

export function CarouselRowSkeleton({
  variant = "listing",
  count = 6,
}: {
  variant?: "listing" | "destination"
  count?: number
}) {
  return (
    <div className="w-full space-y-3" aria-busy="true" aria-label="Loading carousel">
      <div className="flex items-center justify-between px-2 md:px-0">
        <div className="space-y-1.5">
          <Skeleton className="h-5 sm:h-6 w-48 sm:w-64 rounded-lg" />
          <Skeleton className="hidden sm:block h-3.5 w-72 rounded-md" />
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Skeleton className="hidden sm:block h-8 w-20 rounded-full" />
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-8 w-8 rounded-full" />
        </div>
      </div>

      <div className="flex gap-2.5 sm:gap-3.5 md:gap-4 overflow-hidden pl-[4px] md:pl-[2px] pr-3 pt-1.5 pb-4">
        {Array.from({ length: count }).map((_, i) =>
          variant === "destination" ? (
            <div
              key={i}
              className="w-[152px] sm:w-[218px] md:w-[242px] flex-none aspect-[4/5] rounded-2xl overflow-hidden border border-black/[0.06] dark:border-white/[0.08] shadow-[0_3px_12px_rgba(15,23,42,0.08)] bg-card relative"
            >
              <Skeleton className="h-full w-full rounded-none" />
            </div>
          ) : (
            <div
              key={i}
              className="w-[172px] sm:w-[238px] md:w-[260px] flex-none h-[245px] sm:h-[290px] flex flex-col gap-2 rounded-2xl p-2 border border-black/[0.06] dark:border-white/[0.08] shadow-[0_3px_12px_rgba(15,23,42,0.08)] bg-card"
            >
              <Skeleton className="aspect-[16/11] w-full rounded-xl" />
              <div className="space-y-2 px-1.5 pt-1 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-3/4 rounded-md" />
                  <Skeleton className="h-3 w-1/2 rounded-md" />
                  <Skeleton className="h-4 w-1/3 rounded-md" />
                </div>
                <div className="flex gap-2 pt-2 border-t border-border/40">
                  <Skeleton className="h-3 w-14 rounded-full" />
                  <Skeleton className="h-3 w-16 rounded-full" />
                </div>
              </div>
            </div>
          ),
        )}
      </div>
    </div>
  )
}

export function BannerSkeleton() {
  return (
    <div className="w-full my-0 pb-1">
      <div className="min-[450px]:hidden w-full animate-pulse">
        <div className="h-[25rem] w-full bg-zinc-900/60 border-y border-zinc-800 flex flex-col justify-between p-4">
          <div className="space-y-3 my-auto">
            <Skeleton className="h-5 w-24 rounded-full bg-zinc-800" />
            <Skeleton className="h-8 w-2/3 rounded-lg bg-zinc-800" />
            <Skeleton className="h-3.5 w-1/3 rounded-md bg-zinc-800" />
            <Skeleton className="h-9 w-32 rounded-full bg-zinc-800" />
          </div>
          <Skeleton className="h-12 w-full rounded-xl bg-zinc-800/80" />
        </div>
      </div>
      <div className="hidden min-[450px]:flex w-full flex-col items-center">
        <div className="relative h-[408px] lg:h-[468px] w-full flex items-center justify-center">
          <Skeleton className="hidden lg:block absolute w-56 h-[340px] rounded-[24px] bg-muted/70 -translate-x-[520px] -translate-y-11 rotate-[12deg] border border-border/50" />
          <Skeleton className="absolute w-52 lg:w-60 h-[310px] lg:h-[350px] rounded-[24px] bg-muted/85 -translate-x-[255px] lg:-translate-x-[385px] -translate-y-3 rotate-[6.5deg] border border-border/60" />
          <Skeleton className="absolute w-[62%] max-w-[520px] lg:max-w-[680px] h-[340px] lg:h-[396px] rounded-[24px] bg-muted translate-y-3 border border-border/70 shadow-xl z-10" />
          <Skeleton className="absolute w-52 lg:w-60 h-[310px] lg:h-[350px] rounded-[24px] bg-muted/85 translate-x-[255px] lg:translate-x-[385px] -translate-y-3 -rotate-[6.5deg] border border-border/60" />
          <Skeleton className="hidden lg:block absolute w-56 h-[340px] rounded-[24px] bg-muted/70 translate-x-[520px] -translate-y-11 -rotate-[12deg] border border-border/50" />
        </div>
        <div className="mt-1 flex items-center justify-center gap-3">
          <Skeleton className="h-9 w-9 rounded-full bg-muted/80" />
          <Skeleton className="h-9 w-9 rounded-full bg-muted/80" />
        </div>
      </div>
    </div>
  )
}

export function HomePageSkeleton({
  firstRowVariant = "listing",
}: {
  firstRowVariant?: "listing" | "destination"
}) {
  return (
    <div className="w-full">
      <HeroFilterSkeleton />
      <div className="w-full max-w-screen-2xl mx-auto px-3 sm:px-6 lg:px-8 py-4 space-y-8">
        <CarouselRowSkeleton variant={firstRowVariant} />
        <BannerSkeleton />
        <CarouselRowSkeleton variant="listing" />
      </div>
    </div>
  )
}