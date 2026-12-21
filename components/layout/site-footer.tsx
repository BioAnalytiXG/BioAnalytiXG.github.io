import Link from "next/link";
import { Brand } from "@/components/editorial/brand";
import { MotionArt } from "@/components/editorial/motion-art";
import { CookieSettingsButton } from "@/components/cookie-settings-button";
import { siteConfig, legalNav } from "@/lib/site-config";
import { company } from "@/lib/discovery";

export function SiteFooter() {
  return (
    <footer>
      <div className="spread">
        <Brand />
        <div className="links">
          <Link href="/contact">Contact</Link>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          {siteConfig.social.map(({ label, href }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </div>
      </div>
      <MotionArt name="footer-wave" className="footer-wave" />
      <div className="spread legal">
        <span>
          © {new Date().getFullYear()} BioAnalytiX · {company.location}
        </span>
        <div className="links">
          {legalNav.map(({ label, href }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
          <CookieSettingsButton />
        </div>
      </div>
    </footer>
  );
}
