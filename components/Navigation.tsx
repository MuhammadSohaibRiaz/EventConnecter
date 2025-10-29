'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="nav">
      <div className="container nav-content">
        <Link href="/" className="nav-brand">
          EventConnect
        </Link>
        <ul className="nav-links">
          <li>
            <Link 
              href="/" 
              className={`nav-link ${pathname === '/' ? 'active' : ''}`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              href="/events" 
              className={`nav-link ${pathname === '/events' ? 'active' : ''}`}
            >
              Events
            </Link>
          </li>
          <li>
            <Link 
              href="/volunteers" 
              className={`nav-link ${pathname === '/volunteers' ? 'active' : ''}`}
            >
              Volunteers
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}
