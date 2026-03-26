"use client"

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="bg-white shadow-sm">
      <div className="site-container flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-4">
          <img src="/logo.jpg" alt="Gyefam logo" className="h-12 w-12 object-contain" />
          <div>
            <h1 className="text-2xl font-extrabold text-gyefam">GYEFAM</h1>
            <p className="text-sm text-gray-600">Farmers&#39; Hope</p>
          </div>
        </Link>

        <div className="md:hidden">
          <button
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="p-2 rounded-md text-gray-700 hover:bg-gray-100"
          >
            {open ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        <nav className="hidden md:flex items-center gap-4">
          <Link href="/" className="text-gray-700 hover:text-gyefam">Home</Link>
          <Link href="/about" className="text-gray-700 hover:text-gyefam">About</Link>
          <a href="mailto:gyefam.gh@gmail.com" className="btn-primary px-4 py-2 rounded-md">Contact</a>
        </nav>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t">
          <div className="site-container py-4 flex flex-col gap-3">
            <Link href="/" onClick={() => setOpen(false)} className="text-gray-700 hover:text-gyefam">Home</Link>
            <Link href="/about" onClick={() => setOpen(false)} className="text-gray-700 hover:text-gyefam">About</Link>
            <a href="mailto:gyefam.gh@gmail.com" className="btn-primary px-4 py-2 rounded-md inline-block">Contact</a>
          </div>
        </div>
      )}
    </header>
  )
}
