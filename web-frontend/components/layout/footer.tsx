import Link from "next/link";
import { Compass } from "lucide-react";

const platformLinks = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#how-it-works" },
  { label: "Preparation", href: "#exams" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-border bg-surface-low py-12"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="flex flex-col gap-2 md:col-span-5">
            <Link href="#top" className="inline-flex items-center gap-2">
              <span className="inline-flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Compass className="size-4" aria-hidden="true" />
              </span>
              <span className="text-title-md text-foreground">PrepPath</span>
            </Link>
            <p className="max-w-prose text-body-sm text-muted-foreground">
              Modern, distraction-free English test preparation for PTE Academic
              and upcoming IELTS learners.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:col-span-3">
            <h3 className="text-label-lg text-foreground">Platform</h3>
            <ul className="flex flex-col gap-1.5">
              {platformLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-muted-foreground hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:col-span-4">
            <h3 className="text-label-lg text-foreground">Exams</h3>
            <ul className="flex flex-col gap-2">
              <li className="flex items-center justify-between gap-2">
                <Link
                  href="#exams"
                  className="text-body-sm text-muted-foreground hover:text-foreground"
                >
                  PTE Academic
                </Link>
                <span className="rounded-full bg-secondary-container px-2 py-1 text-label-sm text-secondary-container-foreground">
                  Available now
                </span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="text-body-sm text-outline">IELTS</span>
                <span className="rounded-full border border-border bg-muted px-2 py-1 text-label-sm text-muted-foreground">
                  Coming soon
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-body-sm text-muted-foreground">
            Disclaimer: PrepPath is an independent educational platform and is
            not affiliated with, endorsed by, or connected to the owners of PTE
            Academic (Pearson) or IELTS (British Council, IDP, and Cambridge).
          </p>
          <span className="shrink-0 text-label-sm text-outline">
            © 2026 PrepPath
          </span>
        </div>
      </div>
    </footer>
  );
}
