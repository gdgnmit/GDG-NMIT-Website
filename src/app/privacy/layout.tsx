import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata(
  "Privacy Policy",
  "How the GDG on Campus NMIT website collects, uses and protects your personal information.",
  "/privacy"
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
