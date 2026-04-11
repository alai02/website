'use client'

import Link from 'next/link'
import styles from './Navigation.module.css'

export default function Navigation() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navInner}>
        <div className={styles.navContent}>
          {/* Logo */}
          <Link href="/" className={styles.logo}>
            <div className={styles.logoMark}>
              <span>a.</span>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className={styles.navLinks}>
            <NavLink href="#about">About</NavLink>
            <NavLink href="#experience">Experience</NavLink>
          </div>
        </div>
      </div>
    </nav>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className={styles.navLink}>
      {children}
    </a>
  )
}
