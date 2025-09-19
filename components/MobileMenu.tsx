"use client"

import Image from "next/image"
import Link from "next/link"
import { NAV_LINKS } from "@/constants"
import Button from "@/components/Button"
import { useEffect } from "react"

type MobileMenuProps = {
  isOpen: boolean
  onClose: () => void
}

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  // Prevent background scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  return (
    <div
      className={`lg:hidden fixed inset-0 z-[100] transition-opacity duration-200 ${
        isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={!isOpen}
    >
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div
        className={`absolute right-0 top-0 h-full w-4/5 max-w-xs bg-white shadow-xl p-6 flex flex-col gap-6 transition-transform duration-200 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between">
          <Link href="/">
            <Image src="/hilink-logo.svg" alt="logo" width={96} height={32} />
          </Link>
          <button
            aria-label="Close menu"
            onClick={onClose}
            className="p-2 rounded-md cursor-pointer hover:bg-gray-100 active:bg-gray-200"
          >
            <Image src="/close.svg" alt="close" width={20} height={20} className="filter invert" />
          </button>
        </div>

        <nav>
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.key}>
                <Link
                  href={link.href}
                  className="block py-2 text-gray-800 hover:text-gray-600 font-medium"
                  onClick={onClose}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto">
          <Button type="button" title="Login" icon="/user.svg" variant="btn-dark-green" />
        </div>
      </div>
    </div>
  )
}

export default MobileMenu


