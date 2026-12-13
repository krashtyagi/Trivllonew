import React from "react";
import DetailsNavWrapper from "@/components/navbar/detailsNavWraper";

export default function DetailsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DetailsNavWrapper>{children}</DetailsNavWrapper>;
}
