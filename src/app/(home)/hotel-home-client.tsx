"use client";

import { cn } from "@/lib/utils";
import { Suspense, useEffect } from "react";
import { ErrorBoundary } from "react-error-boundary";
import HomeDiscoveryFramePage from "@/components/frame-pages/HomeDiscoveryFramePage";
import { DiscoveryBackdrop } from "@/components/ui/DiscoveryBackdrop";
import type { CityTrends } from "@/types";
import { HomePageSkeleton } from "@/components/loader/skeleton";
import { MessageModal } from "@/components/messagemodal";
import { useIsMobile } from "@/hooks/use-mobile";
import { Categories } from "@/types";
import FilterBox from "@/components/filter-bar/fiter_box";
import { CommonPagesStyles } from "@/styles/commonpages-styles";
import SearchInput from "@/constants/search-box-components/search-input";
import { Calendar, MapPin, User } from "lucide-react";
import { useHotelStore } from "@/store/hotel.store";
import GuestSelector from "@/components/filter-bar/newui-selectedCounter";
import HotelCalendern from "@/components/navbar/filter-nav-bar/calander05";

export type HotelFramePageProps = {
  className?: string;
  type: Categories;
  popularTrends?: CityTrends[];
};

export interface HotelData {
  data: hoteldata[];
}

export type hoteldata = {
  _id: string;
  name: string;
  city: string;
  image: string;
  startingPrice?: number | null;
  rating?: number;
  numReviews?: number;
  amenities?: string[];
  images?: string[];
};

const HotelHomeClient = () => {
  const { city, setCity, date, guests } = useHotelStore();

  useEffect(() => {
    try {
      localStorage.removeItem("nextRoute");
      localStorage.removeItem("like");
    } catch {}
  }, []);
  const ismobile = useIsMobile();

  return (
    <div className={cn("w-full", ismobile ? "" : "")}>
      <ErrorBoundary fallback={<MessageModal title="Error" description="Something went wrong" />}>
        <Suspense fallback={<HomePageSkeleton firstRowVariant="destination" />}>
          <FilterBox
            city={city}
            date={date}
            guests={guests}
            FilterBoxValues={{
              filterBlocks: [
                {
                  label: "Check-in - Check-out",
                  icon: Calendar,
                  element: <HotelCalendern hookname="hotels" />,
                  text: "Add dates",
                },
                {
                  label: "Guests",
                  icon: User,
                  element: <GuestSelector />,
                  text: "Add Guests",
                },
              ],
              videos: [
                {
                  title: "Capture the Joy.",
                  description: "450+ vacation rentals, 120 local guides, and endless memories.",
                  link: "/search-box-videos/sardaar.mp4",
                },
                {
                  title: "Classic Rooms.",
                  description: "Stay in comfort and style.",
                  link: "/search-box-videos/room.mp4",
                },
              ],
            }}
            type="home"
            link="/hotels"
            directions={
              <div className="w-full flex gap-2">
                <div className="flex-1">
                  <SearchInput
                    Icon={MapPin}
                    placeholder="Search Destination...."
                    label="hotel"
                    value={city}
                    setCity={(e) => setCity(e)}
                  />
                </div>
              </div>
            }
          />

          <DiscoveryBackdrop>
            <div
              className={cn(
                CommonPagesStyles,
                "md:flex-col flex gap-2 md:gap-4 bg-transparent pt-1 pb-4 md:py-4"
              )}
            >
              <HomeDiscoveryFramePage />
            </div>
          </DiscoveryBackdrop>
        </Suspense>
      </ErrorBoundary>
    </div>
  );
};

export default HotelHomeClient;

