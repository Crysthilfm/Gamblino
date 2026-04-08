'use client';
import React, { FC } from "react";

type LinkProps = {
  href: string;
  label: string;
};

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 transition-colors duration-500 bg-gradient-to-b from-white/80 to-transparent p-6">
      <div className="max-auto flex justify-center space-x-8">
        <NavItem href="/" label="Lotto" />
        <NavItem href="/dice" label="Dice" />
        <NavItem href="/about" label="About" />
      </div>
    </nav>
  );
};

const NavItem = ({ href, label }: LinkProps) => (
  <a
    href={href}
    className="relative px-6 py-2 text-slate-600 hover:text-slate-900 font-semibold text-lg transition-all duration-300 ease-out transform hover:scale-105 active:scale-95 group bg-white/60 hover:bg-white/90 rounded-full shadow-sm hover:shadow-md"
  >
    {label}
    <span className="absolute bottom-[-2px] left-[10%] w-[80%] h-[3px] bg-yellow-400 rounded-full scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
  </a>
);

export default Navbar;