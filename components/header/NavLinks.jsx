import Link from "next/link";
import { DonateLink } from "@/components/header/DonateLink";
import { IconSocial } from "@/components/header/IconSocial";
import { JoinUs } from "@/components/header/JoinUs";

export function NavLinks({ mobile, styles }) {
  const navclasses = mobile ? "text-white flex flex-col" : "text-white flex";

  return (
    <div className={styles}>
      <nav className={navclasses}>
        <Link href="/">
          <div className="mx-2 text-white">Home</div>
        </Link>
        <div className="mx-2 text-white">
          <a
            href="https://www.orangevalehistory.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Org
          </a>
        </div>
        <Link href="/sponsors">
          <div className="mx-2">Sponsors</div>
        </Link>
        <Link href="/events">
          <div className="mx-2">Events</div>
        </Link>
      </nav>
      <div className="mx-2 my-3 md:hidden">
        <JoinUs />
      </div>
      <div className="mx-2 my-3 md:hidden">
        <IconSocial />
      </div>
      <div className="mx-2 md:hidden">
        <DonateLink />
      </div>
    </div>
  );
}
