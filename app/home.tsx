"use client";

import { FaqAccordion } from "@/components/faq-accordion";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { homeFaqs } from "@/lib/faq";
import { trackEvent } from "@/lib/analytics";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

const scrapeLine =
  "AI agents scrape · crawl · index · train · resell · scrape · crawl · index · train · resell · ";

const readingRoutes = [
  {
    serial: "DOC · 01",
    href: "/offline-password-manager",
    title: "Offline password manager",
    summary: "How phone-local custody works without cloud sync or internet permission.",
  },
  {
    serial: "DOC · 02",
    href: "/alternatives",
    title: "Compare alternatives",
    summary: "MuteVault vs. KeePassDX, KeePass Offline, and cloud password managers.",
  },
  {
    serial: "DOC · 03",
    href: "/security",
    title: "Security & encryption",
    summary: "No INTERNET permission, local vault, and optional AES-256-GCM key copy.",
  },
  {
    serial: "DOC · 04",
    href: "/blog",
    title: "Dispatches & research",
    summary: "Why cloud breaches and AI scraping make offline password storage essential.",
  },
] as const;

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 10h13M11 5l5 5-5 5" />
    </svg>
  );
}

function ScrapeAgents() {
  const reduce = useReducedMotion();

  return (
    <div className="scrape-field" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((lane) => (
        <motion.i
          key={lane}
          className="scrape-agent"
          style={{ top: `${18 + lane * 16}%` }}
          animate={
            reduce
              ? undefined
              : { left: ["-12%", "108%"], opacity: [0, 1, 1, 0] }
          }
          transition={{
            duration: 9 + lane * 1.6,
            repeat: Infinity,
            ease: "linear",
            delay: lane * 1.1,
          }}
        />
      ))}
    </div>
  );
}

function ScrapeTicker() {
  const reduce = useReducedMotion();

  return (
    <div className="scrape-ticker" aria-hidden="true">
      <motion.p
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        {scrapeLine}
        {scrapeLine}
      </motion.p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="landing">
      <SiteHeader currentPath="/" />

      <section className="hero" aria-labelledby="hero-title">
        <ScrapeAgents />
        <div className="hero-copy">
          <h1 id="hero-title" className="r-headline">
            Offline passwords,
            <br />
            nowhere to leak.
          </h1>
          <p className="hero-deck r-hero-deck">
            An offline password manager for Android. Keep your logins out of
            cloud leaks and AI scrapers — stored on your phone, with no internet
            permission.
          </p>
          <ScrapeTicker />
        </div>

        <div className="access-pass r-certificate-shell">
          <div className="pass-art">
            <img
              className="seal-plate r-seal-plate"
              src="/brand/seal.svg"
              alt="Engraved MuteVault seal that reads Offline Vault and No Internet."
            />
          </div>
          <div className="claim-stub">
            <p className="claim-label r-claim-label">Claim free access</p>
            <div className="auth-preview r-auth-options" aria-hidden="true">
              <span>
                <b className="google-g">G</b> Continue with Google
              </span>
              <span>
                <b className="mail-glyph" />
                or with email
              </span>
            </div>
            <Link
              className="button button-stamp r-stub-cta"
              href="/login"
              onClick={() => trackEvent("cta_click", { location: "hero_stub", destination: "/login" })}
            >
              Get MuteVault free
              <Arrow />
            </Link>
            <div className="serial r-serial-block" aria-hidden="true">
              <span>Serial: MV-000001</span>
              <i />
            </div>
          </div>
        </div>
      </section>

      <section className="proof-intro r-proof-band" id="offline">
        <img
          className="proof-guilloche r-proof-guilloche"
          src="/brand/trust-waves.svg"
          alt=""
        />
        <div className="proof-intro-copy">
          <h2 className="r-proof-title">Offline. No internet permission.</h2>
          <p className="r-proof-copy">
            The Android vault stays on your phone with zero cloud sync. A
            separate website account only gates the free APK download and can
            hold an optional recovery key.
          </p>
        </div>
      </section>

      <section className="utility-section" id="daily">
        <div className="utility-heading">
          <h2>Useful every day. Quiet by design.</h2>
          <p>
            Fast local search, strong password generation, and automatic
            clipboard clearing — without turning your vault into someone
            else&apos;s cloud dataset.
          </p>
        </div>
        <div className="utility-ledger">
          {[
            ["Find", "Search every login instantly, including notes and websites."],
            ["Make", "Generate a strong password whenever a new account asks for one."],
            ["Use", "Copy what you need; the clipboard clears itself in about 20 seconds."],
            ["Lock", "Leave the app and your vault locks on the timeout you choose."],
          ].map(([verb, detail], index) => (
            <motion.article
              className="ledger-row"
              key={verb}
              whileHover={{ x: 8 }}
              transition={{ duration: 0.25 }}
            >
              <span className="ledger-serial">MV-{String(index + 1).padStart(3, "0")}</span>
              <h3>{verb}</h3>
              <p>{detail}</p>
              <span className="ledger-status">Local</span>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="manifest-section" id="sync">
        <div className="manifest-copy">
          <h2>No cloud sync for the vault.</h2>
          <p>
            Android apps must declare internet access in{" "}
            <code>AndroidManifest.xml</code>. MuteVault does not. Your logins,
            notes, and attached photos stay inside the encrypted database on your
            phone.
          </p>
          <div className="manifest-proof" aria-label="Android manifest proof">
            <span>AndroidManifest.xml</span>
            <code>INTERNET permission</code>
            <strong>Not declared</strong>
          </div>
        </div>
        <div className="transfer-story">
          <span className="transfer-file">mutevault.vault</span>
          <div className="transfer-line" aria-hidden="true">
            <i />
          </div>
          <h3>Move one encrypted file. Not an account.</h3>
          <p>
            Export a <code>.vault</code> backup, carry it via USB, Nearby Share,
            or any folder you choose, and restore it on your next phone.{" "}
            <Link className="text-link" href="/guides/backup-and-transfer">
              Read backup guide
            </Link>
          </p>
        </div>
      </section>

      <section className="recovery-section" id="recovery">
        <div className="recovery-seal" aria-hidden="true">
          <img className="brand-mark" src="/brand/emblem.svg" alt="" width={32} height={32} />
          <span>Optional web recovery</span>
        </div>
        <div>
          <h2>Backup and recovery.</h2>
          <p>
            MuteVault shows a recovery key once during setup. Keep an offline
            copy, or optionally save an AES-256-GCM encrypted copy in your
            website account. The vault itself stays on the phone.{" "}
            <Link href="/security">See full security model</Link>
          </p>
        </div>
        <Link
          className="button recovery-action"
          href="/login?next=/account"
          onClick={() =>
            trackEvent("cta_click", { location: "home_recovery", destination: "/login?next=/account" })
          }
        >
          Protect my recovery key
          <Arrow />
        </Link>
      </section>

      <section className="utility-section reading-strip" id="learn-more">
        <div className="utility-heading">
          <h2>How it works, in full.</h2>
          <p>
            Keep the landing page light—open any dossier below for comparisons,
            security architecture, transfer steps, and research on data leaks.
          </p>
        </div>
        <div className="reading-grid">
          {readingRoutes.map((item) => (
            <Link key={item.href} href={item.href} className="reading-card">
              <span className="ledger-serial">{item.serial}</span>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <span className="reading-card-link">Read page →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="utility-section" id="faq">
        <div className="utility-heading">
          <h2>Key questions.</h2>
          <p>
            Straight answers about offline storage, Android installation, and
            moving phones.{" "}
            <Link href="/faq">View all {11} FAQs</Link>
          </p>
        </div>
        <FaqAccordion items={homeFaqs} />
        <div className="faq-footer-link">
          <Link className="text-link" href="/faq">
            Read all FAQs &amp; technical answers →
          </Link>
        </div>
      </section>

      <section className="closing-section">
        <div className="closing-lines" aria-hidden="true" />
        <p className="closing-mark">MuteVault / Android / Free access</p>
        <h2>Put your passwords somewhere the internet cannot reach.</h2>
        <Link
          className="button button-primary"
          href="/login"
          onClick={() => trackEvent("cta_click", { location: "home_closing", destination: "/login" })}
        >
          Get MuteVault free
          <Arrow />
        </Link>
      </section>

      <SiteFooter />
    </main>
  );
}
