import { permanentRedirect } from "next/navigation";

export default function LegacyTourRedirectPage() {
  permanentRedirect("/tours");
}
