import Image from "next/image";
import Link from "next/link";
import { DonateLink } from "@/components/header/DonateLink";
import { IconMobileNavigation } from "@/components/header/IconMobileNavigation";
import { IconSocial } from "@/components/header/IconSocial";
import { JoinUs } from "@/components/header/JoinUs";
import { NavLinks } from "@/components/header/NavLinks";

export default function Header({ siteTitle }) {
  return (
    <header className="bg-gray-900 text-white">
      <div className="grid grid-cols-1 md:grid-cols-3 items-center px-5 bg-gray-900 text-white">
        <div
          id="left"
          className="flex items-center justify-start md:justify-start w-full md:w-auto"
        >
          <Image
            alt="Orangevale History Project Museum logo"
            className="inline-block my-4"
            src="/images/ov-history-museum-01sm.jpg"
            width={180}
            height={128}
            style={{ maxHeight: "8rem", width: "auto", height: "auto" }}
            priority
          />
          <Link
            href="/"
            className="hidden text-xl font-bold no-underline lg:inline-block pl-4"
          >
            {siteTitle}
          </Link>
        </div>

        <div id="middle" className="hidden lg:flex justify-center">
          <NavLinks styles="flex flex-row font-sans font-light justify-center space-between px-3 pb-2 text-white text-2xl" />
        </div>

        <div id="right" className="w-full mx-auto">
          <div className="hidden lg:flex justify-end pb-2">
            <JoinUs />
            <IconSocial />
            <DonateLink />
          </div>

          <div className="lg:hidden flex justify-end pb-2">
            <IconMobileNavigation />
          </div>
        </div>
      </div>
      <Link
        href="/"
        className="inline-block w-full text-center lg:hidden text-xl md:text-2xl font-bold no-underline mb-2"
      >
        {siteTitle}
      </Link>
    </header>
  );
}
