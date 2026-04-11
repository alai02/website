'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { coopExperiences } from '@/data/coop-experiences'
import styles from './CoopPage.module.css'

interface CoopPageProps {
  id: string
}

export default function CoopPage({ id }: CoopPageProps) {
  const experience = coopExperiences[id]
  const [activeSection, setActiveSection] = useState('introduction')

  if (!experience) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />
        <div className="pt-32 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Experience not found</h1>
        </div>
        <Footer />
      </div>
    )
  }

  const sections = Object.entries(experience.sections)

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace('#', '')
      if (hash && experience.sections[hash]) {
        setActiveSection(hash)
      }
    }

    syncHash()
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [experience.sections])

  return (
    <div className={styles.container}>
      <Navigation />

      <main className={styles.pageMain}>
        {/* Hero section with company accent color */}
        <div className={styles.hero} style={{ background: `linear-gradient(to right, ${experience.accentColor}, ${experience.accentColor})` }}>
          <div className={styles.heroInner}>
            <h1 className={styles.heroTitle}>{experience.company}</h1>
            <p className={styles.heroSubtitle}>{experience.role}</p>
            <p className={styles.heroPeriod}>{experience.period}</p>
          </div>
        </div>

        {/* Content section */}
        <div className={styles.contentSection}>
          <div className={styles.contentInner}>
            {/* Navigation tabs */}
            <div className={styles.tabs}>
              <div className={styles.tabList}>
                {sections.map(([key, section]) => (
                  <a
                    key={key}
                    href={`#${key}`}
                    onClick={() => setActiveSection(key)}
                    className={`${styles.tabButton} ${activeSection === key ? styles.tabButtonActive : ''}`}
                    style={
                      activeSection === key
                        ? { background: `linear-gradient(to right, ${experience.accentColor}, ${experience.accentColor})`, color: '#ffffff', borderColor: 'transparent' }
                        : undefined
                    }
                  >
                    {section.title}
                  </a>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className={styles.prose}>
              {sections.map(([key, section]) => (
                <section id={key} key={key} className={styles.sectionBlock}>
                  <h2
                    className={styles.sectionTitle}
                    style={{ background: `linear-gradient(to right, ${experience.accentColor}, ${experience.accentColor})` }}
                  >
                    {section.title}
                  </h2>
                  <div className={styles.sectionText}>{section.content}</div>
                </section>
              ))}
            </div>

            {/* Navigation between experiences */}
            <div className={styles.navigationFooter}>
              <div className={styles.navigationFooterInner}>
                <Link href="/#experience" className={styles.navLinkSecondary}>
                  ← Back to all experiences
                </Link>
                <Link href="/#experience" className={styles.navButton}>
                  View main portfolio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
