import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata(
  "Terms of Service",
  "The terms for using the GDG on Campus NMIT website.",
  "/terms"
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
