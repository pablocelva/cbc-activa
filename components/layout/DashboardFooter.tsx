import { siteConfig } from "@/lib/site-config";

export function DashboardFooter() {
  return (
    <footer className="border-t border-border px-6 py-5 text-sm text-ink-muted md:px-10">
      {siteConfig.brandName} · {siteConfig.fullName} · {siteConfig.location}
    </footer>
  );
}
