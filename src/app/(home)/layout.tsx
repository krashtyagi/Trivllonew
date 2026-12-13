import React from "react";
import NavWrapper from "@/components/navbar/nav.wraper";
import { NuqsContextProvider } from "@/context/NuqsContentProvider";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NavWrapper>
      <NuqsContextProvider>{children}</NuqsContextProvider>
    </NavWrapper>
  );
}
