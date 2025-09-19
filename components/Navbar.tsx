"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, useCallback } from "react"
import {NAV_LINKS} from "@/constants" 
import Button from "@/components/Button" 
import MobileMenu from "@/components/MobileMenu"

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const openMenu = useCallback(() => setIsMobileMenuOpen(true), [])
  const closeMenu = useCallback(() => setIsMobileMenuOpen(false), [])

  return (
    <nav className="flex justify-between items-center max-container relative z-[100] p-5">
        <Link href="/" className="px-10">
            <Image src="/hilink-logo.svg" alt="logo" width={74} height={24} />
        </Link>

        <ul className="hidden lg:flex gap-8 font-medium flex-center">
            {NAV_LINKS.map((link) => (
                <li key={link.key}>
                    <Link href={link.href} className="hover:text-gray-500 hover:font-bold  ">
                        {link.label}
                    </Link>
                </li>
            ))}
        </ul>
        <div className="hidden lg:flex ">
            <Button 
            type="button"
            title="Login"
            icon="/user.svg"
            variant="btn-dark-green" 
            />
        </div>

        <button
          aria-label="Open menu"
          onClick={openMenu}
          className="inline-flex items-center justify-center p-2 rounded-md lg:hidden hover:bg-gray-100 active:bg-gray-200"
        >
        <Image 
        src="/menu.svg" 
        alt="menu" 
        width={20} 
        height={20} 
        />
        </button>
        <MobileMenu isOpen={isMobileMenuOpen} onClose={closeMenu} />
    </nav>
  )
}

export default Navbar