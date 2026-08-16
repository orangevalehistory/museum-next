"use client";

import { useState } from "react";
import { CgClose, CgMenu } from "react-icons/cg";
import { NavLinks } from "@/components/header/NavLinks";

const styles = "lg:hidden font-sans font-light";

export function IconMobileNavigation() {
  const [open, setOpen] = useState(false);

  return (
    <nav className={styles}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="absolute right-3 top-3 cursor-pointer"
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {open ? <CgClose size="40px" /> : <CgMenu size="40px" />}
      </button>
      {open && (
        <NavLinks
          mobile
          styles="block absolute right-5 bg-gray-900 border-2 border-orange-500 p-2 leading-8 z-50 text-xl"
        />
      )}
    </nav>
  );
}
