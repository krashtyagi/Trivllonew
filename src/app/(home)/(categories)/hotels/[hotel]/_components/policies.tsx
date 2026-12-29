"use client";

import React from "react";
import { PageSkeleton } from "@/components/loader/skeleton";
import { MessageModal } from "@/components/messagemodal";
import { Card, CardContent } from "@/components/ui/card";
import { useGetHotelPolicies } from "@/services/hotel/querys";
import {
    DoorOpen,
    DoorClosed,
    CalendarX,
    Baby,
    Users,
    Moon,
    CigaretteOff,
    PawPrint,
    ShieldCheck,
} from "lucide-react";

export function HotelPolicies({ id }: { id: string }) {
    const { data, isLoading, isError } = useGetHotelPolicies(id);

    if (isLoading) return <PageSkeleton />;
    if (isError) return <MessageModal title="Error" description="Something went wrong" />;

    const policy = (data?.data || data || {}) as {
        checkInTime?: string;
        checkInNote?: string;
        checkOutTime?: string;
        checkOutNote?: string;
        cancellationPolicy?: string;
        prepaymentRequired?: boolean;
        childrenAllowed?: boolean;
        childrenPolicy?: string;
        extraBedPolicy?: string;
        ageRestriction?: string;
        smokingAllowed?: boolean;
        smokingPolicy?: string;
        petsAllowed?: boolean;
        petPolicy?: string;
        quietHours?: string;
    };

    const checkInTime = policy.checkInTime || "12:00 PM – 11:00 PM";
    const checkInNote =
        policy.checkInNote ||
        "Please notify the property in advance if you expect to arrive after 11:00 PM.";
    const checkOutTime = policy.checkOutTime || "08:00 AM – 11:00 AM";
    const checkOutNote =
        policy.checkOutNote ||
        "Late check-out is subject to availability and room turnover.";
    const cancellationPolicy =
        policy.cancellationPolicy ||
        "Cancellation and prepayment policies vary by room type and rate plan. Please review specific conditions when selecting your room option.";
    const childrenPolicy =
        policy.childrenPolicy ||
        (policy.childrenAllowed === false
            ? "Children are not permitted at this property."
            : "Children of all ages are welcome.");
    const extraBedPolicy =
        policy.extraBedPolicy ||
        "Extra beds and cribs are subject to availability and room capacity.";
    const ageRestriction =
        policy.ageRestriction ||
        "Primary guest must be at least 18 years of age with a valid government-issued photo ID.";
    const quietHours = policy.quietHours || "22:00 (10:00 PM) and 07:00 (7:00 AM)";
    const smokingAllowed = policy.smokingAllowed === true;
    const smokingPolicy =
        policy.smokingPolicy ||
        (smokingAllowed
            ? "Smoking is allowed in designated areas of the property."
            : "Smoking is strictly prohibited indoors. Designated outdoor smoking areas are available.");
    const petsAllowed = policy.petsAllowed === true;
    const petPolicy =
        policy.petPolicy ||
        (petsAllowed
            ? "Pets are welcome on request. Additional charges may apply."
            : "Pets are not allowed on the property.");

    const PolicyItem = ({
        icon: Icon,
        title,
        children,
        alignTop = false,
    }: {
        icon: React.ComponentType<{ className?: string }>;
        title: string;
        children: React.ReactNode;
        alignTop?: boolean;
    }) => (
        <div className={`flex ${alignTop ? 'items-start' : 'items-start'} gap-4 p-4 sm:p-5`}>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary mt-0.5">
                <Icon className="h-4.5 w-4.5" />
            </div>
            <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-foreground mb-0.5">{title}</h3>
                <div className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {children}
                </div>
            </div>
        </div>
    );

    return (
        <div className="w-full mx-auto space-y-4">
            <div className="px-1">
                <h2 className="text-lg md:text-xl font-bold tracking-tight dark:text-zinc-300 text-zinc-800 flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                    Hotel Policies & House Rules
                </h2>
                <p className="text-xs md:text-sm text-muted-foreground mt-0.5">
                    Standard guest rules, timings, and property terms for your stay.
                </p>
            </div>

            <Card className="overflow-hidden border sm:border shadow-sm rounded-2xl bg-card/60 backdrop-blur-sm">
                <CardContent className="p-0 divide-y divide-border/60">
                    {/* Time Based Policies Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border/60">
                        <PolicyItem icon={DoorOpen} title="Check-in">
                            <span className="font-semibold text-foreground">{checkInTime}</span>
                            <p className="text-xs mt-1 text-muted-foreground">
                                {checkInNote}
                            </p>
                        </PolicyItem>
                        <PolicyItem icon={DoorClosed} title="Check-out">
                            <span className="font-semibold text-foreground">{checkOutTime}</span>
                            <p className="text-xs mt-1 text-muted-foreground">
                                {checkOutNote}
                            </p>
                        </PolicyItem>
                    </div>

                    {/* Detailed Policies */}
                    <PolicyItem icon={CalendarX} title="Cancellation & Prepayment" alignTop>
                        <p>{cancellationPolicy}</p>
                        {policy.prepaymentRequired && (
                            <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mt-1">
                                Prepayment is required to confirm this stay.
                            </p>
                        )}
                    </PolicyItem>

                    <PolicyItem icon={Baby} title="Children & Extra Beds" alignTop>
                        {childrenPolicy} {extraBedPolicy}
                    </PolicyItem>

                    {/* Grid for rules */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border/60">
                        <PolicyItem icon={Users} title="Age & ID Requirement">
                            {ageRestriction}
                        </PolicyItem>
                        <PolicyItem icon={Moon} title="Quiet Hours">
                            Quiet hours are observed between <span className="text-foreground font-semibold">{quietHours}</span> for all guests.
                        </PolicyItem>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border/60">
                        <PolicyItem icon={CigaretteOff} title="Smoking Policy">
                            <span className={smokingAllowed ? "text-emerald-700 dark:text-emerald-400 font-medium" : "text-destructive font-medium"}>
                                {smokingPolicy}
                            </span>
                        </PolicyItem>
                        <PolicyItem icon={PawPrint} title="Pet Policy">
                            <span className={petsAllowed ? "text-emerald-700 dark:text-emerald-400 font-medium" : "text-destructive font-medium"}>
                                {petPolicy}
                            </span>
                        </PolicyItem>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}