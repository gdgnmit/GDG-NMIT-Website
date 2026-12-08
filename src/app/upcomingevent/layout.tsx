import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata(
  "Upcoming Event",
  "Our next event is coming soon. Stay tuned and follow GDG on Campus NMIT for updates.",
  "/upcomingevent"
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
