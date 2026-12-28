import Link from "next/link";
import { Compass } from "lucide-react";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa6";
import { ROUTES } from "@/constants/route";

const platformLinks = [
  { label: "Home", href: ROUTES.HOME },
  { label: "About", href: ROUTES.ABOUT },
  { label: "Preparation", href: ROUTES.PREPARATION },
  { label: "Contact", href: ROUTES.CONTACT },
];

// replace with your own profile URLs
const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/", icon: FaFacebookF },
  { label: "Instagram", href: "https://www.instagram.com/", icon: FaInstagram },
  { label: "YouTube", href: "https://www.youtube.com/", icon: FaYoutube },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: FaLinkedinIn },
  { label: "GitHub", href: "https://github.com/", icon: FaGithub },
];

const linkStyle =
  "relative w-fit text-body-sm text-muted-foreground transition-colors duration-300 hover:text-primary after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-low">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="grid grid-cols-2 gap-8 py-10 md:grid-cols-12">
          <div className="col-span-2 flex flex-col gap-4 md:col-span-6">
            <Link href={ROUTES.HOME} className="inline-flex w-fit items-center gap-2">
              <span className="inline-flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Compass className="size-5" aria-hidden="true" />
              </span>
              <span className="text-title-lg text-foreground">
                Prep<span className="text-highlight">Path</span>
              </span>
            </Link>
            <p className="max-w-sm text-body-sm text-muted-foreground">
              Modern, distraction-free English test preparation for PTE Academic
              and upcoming IELTS learners.
            </p>
            <ul className="flex flex-wrap gap-2">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-col gap-3 md:col-span-3"
          >
            <h3 className="text-label-lg text-foreground">Links</h3>
            <ul className="flex flex-col gap-2">
              {platformLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkStyle}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-3 md:col-span-3">
            <h3 className="text-label-lg text-foreground">Exams</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex flex-wrap items-center gap-2">
                <Link href={ROUTES.PREPARATION} className={linkStyle}>
                  PTE Academic
                </Link>
                <span className="rounded-full bg-secondary-container px-2 py-0.5 text-label-sm text-secondary-container-foreground">
                  Available
                </span>
              </li>
              <li className="flex flex-wrap items-center gap-2">
                <span className="text-body-sm text-muted-foreground">
                  IELTS
                </span>
                <span className="rounded-full border border-border bg-muted px-2 py-0.5 text-label-sm text-muted-foreground">
                  Coming soon
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-border pt-6 md:flex-row md:items-start md:justify-between">
          <p className="max-w-2xl text-body-sm text-muted-foreground">
            Disclaimer: PrepPath is an independent educational platform and is
            not affiliated with, endorsed by, or connected to the owners of PTE
            Academic (Pearson) or IELTS (British Council, IDP, and Cambridge).
          </p>
          <span className="shrink-0 text-label-sm text-muted-foreground">
            © 2025 PrepPath
          </span>
        </div>
      </div>
    </footer>
  );
}
