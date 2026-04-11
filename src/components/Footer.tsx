'use client'

import Link from 'next/link'
import styles from './Footer.module.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const coopExperiences = [
    { title: 'v-Eden', slug: 'veden' },
    { title: 'The Cooperators', slug: 'cooperators' },
    { title: 'IBM Watson Health', slug: 'ibm' },
    { title: 'Scotiabank (2019)', slug: 'scotia' },
    { title: 'Scotiabank (2019 - Term 2)', slug: 'scotia2' },
  ]

  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerGrid}>
          <div>
            <div className={styles.brandLogoContainer}>
              <div className={styles.brandLogoMark}>
                <span>a.</span>
              </div>
            </div>
            <p className={styles.footerText}>Engineering the future with code</p>
          </div>

          <div>
            <h3 className={styles.footerHeading}>Navigation</h3>
            <ul className={styles.footerList}>
              <li className={styles.footerListItem}>
                <a href="#about" className={styles.footerLink}>
                  About
                </a>
              </li>
              <li className={styles.footerListItem}>
                <a href="#experience" className={styles.footerLink}>
                  Experience
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={`${styles.footerHeading} ${styles.footerHeadingSmall}`}>
              Co-op Archive
            </h3>
            <ul className={styles.footerList}>
              {coopExperiences.map((coop) => (
                <li key={coop.slug} className={styles.footerListItem}>
                  <Link href={`/coop/${coop.slug}`} className={styles.footerLink}>
                    {coop.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.footerHeading}>Social</h3>
            <ul className={styles.footerList}>
              <li className={styles.footerListItem}>
                <a
                  href="https://www.linkedin.com/in/alexlai02/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerLink}
                >
                  LinkedIn
                </a>
              </li>
              <li className={styles.footerListItem}>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerLink}
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={styles.footerHeading}>Contact</h3>
            <ul className={styles.footerList}>
              <li className={styles.footerListItem}>
                <a href="mailto:alexlai7704@gmail.com" className={styles.footerLink}>
                  Email
                </a>
              </li>
              <li className={styles.footerListItem}>
                <span style={{ color: '#64748b' }}>Toronto, ON</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.footerDivider}>
          <div className={styles.footerBottom}>
            <p>© {currentYear} Alex Lai. All rights reserved.</p>
            <p>Was just messing around with Vibe Coding to build this site - hope you like it!</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
