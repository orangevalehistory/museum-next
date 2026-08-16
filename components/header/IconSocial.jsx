import Link from "next/link";
import {
  FaCalendarAlt,
  FaFacebook,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

function SocialItem({ href, label, children, internal }) {
  const className = "md:my-3 mx-3 inline-block";

  if (internal) {
    return (
      <div className="inline md:block">
        <Link className={className} href={href} target="_blank" rel="noreferrer">
          {children}
          <span className="sr-only">{label}</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="inline md:block">
      <a className={className} href={href} target="_blank" rel="noreferrer">
        {children}
        <span className="sr-only">{label}</span>
      </a>
    </div>
  );
}

export function IconSocial() {
  return (
    <div className="inline-block m-0 mt-2 md:flex">
      <SocialItem
        href="https://www.youtube.com/channel/UCweueUCQIa05jrevbAZSu4w"
        label="YouTube"
      >
        <FaYoutube size="30px" />
      </SocialItem>
      <SocialItem
        href="https://www.facebook.com/profile.php?id=61573316514318"
        label="Facebook"
      >
        <FaFacebook size="30px" />
      </SocialItem>
      <SocialItem
        href="https://www.instagram.com/ovhistoryproject/"
        label="Instagram"
      >
        <FaInstagram size="30px" />
      </SocialItem>
      <SocialItem href="/events/" label="Events" internal>
        <FaCalendarAlt size="30px" />
      </SocialItem>
    </div>
  );
}
