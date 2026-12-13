"use client";

import Gallery from "@/app/(home)/(categories)/_componentsRoot_categories/gallery";
import { HotelImage } from "@/types";
import React from "react";

export function LayoutGridDemo({
  images: imagelist,
  v = "default",
  entityName,
  city,
}: {
  images?: (HotelImage | any)[];
  v?: "base4" | "default";
  entityName?: string;
  city?: string;
}) {
  if (!imagelist || imagelist.length === 0) {
    return (
      <div className="w-full py-8 text-center text-muted-foreground">
        No images available
      </div>
    );
  }

  const imageUrls = imagelist
    ?.map((img) => (typeof img === "string" ? img : (img as any)?.url))
    ?.filter(Boolean);

  if (imageUrls.length === 0) {
    return (
      <div className="w-full py-8 text-center text-muted-foreground">
        No images available
      </div>
    );
  }

  const labelPrefix = entityName
    ? `${entityName}${city ? ` in ${city}` : ""}`
    : "Property";

  const featuredImage = imageUrls[0];

  const gridImages = imageUrls.slice(1, 5).map((src, idx) => ({
    src,
    alt: `${labelPrefix} — Photo ${idx + 2}`,
  }));

  while (gridImages.length < 4) {
    gridImages.push({
      src: featuredImage,
      alt: `${labelPrefix} — Gallery View`,
    });
  }

  const remainingImages = imageUrls.slice(5);
  const additionalSections = [];
  for (let i = 0; i < remainingImages.length; i += 4) {
    const chunk = remainingImages.slice(i, i + 4);
    additionalSections.push({
      type: "grid",
      images: chunk.map((src, idx) => ({
        src,
        alt: `${labelPrefix} — Photo ${idx + 6 + i}`,
      })),
    });
  }

  const gallerySections = [
    {
      images: [
        {
          src: featuredImage,
          alt: `${labelPrefix} — Main View`,
        },
      ],
    },
    {
      type: "grid",
      images: gridImages,
    },
    ...additionalSections,
  ];

  return (
    <div className="py-2 w-full">
      <Gallery
        sections={gallerySections}
        variant={v === "default" ? "default" : "base4"}
      />
    </div>
  );
}
