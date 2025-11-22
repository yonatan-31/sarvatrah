"use client";
import React from "react";
import Link from "next/link";

interface LinksProps {
  about: string;
  isActive: string;
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const Links = ({ about, isActive, setActive }: LinksProps) => {
  return (
    <Link
      href="/"
      onClick={() => setActive(about)}
      className={`
    relative font-normal text-[20px] text-white capitalize pb-1
    ${
      isActive === about &&
      "after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2 after:bottom-0 after:h-0.5 after:w-[79px] after:bg-white"
    }
   ${["Car", "Cruise", "Flights"].includes(about) && "hidden lg:inline-block"}
  `}
    >
      {about}
    </Link>
  );
};

export default Links;
