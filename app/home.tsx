"use client";

import { BrandMark } from "@/components/brand-mark";
import { SiteFooter } from "@/components/site-footer";
import { faqs } from "@/lib/faq";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const scrapeLine =
  "AI agents scrape · crawl · index · train · resell · scrape · crawl · index · train · resell · ";

const compareRows = [
  ["Where logins live", "On that Android phone", "On the vendor’s servers, copied to signed-in devices"],
  ["Internet permission", "Not declared", "Required for the account and for sync"],
  ["Account for the vault", "None. The website account only downloads the APK", "Required to open the product"],
  ["Sync", "None. You copy one encrypted .vault file", "Automatic cloud sync"],
  ["New phone", "Export, carry the file, restore. Restore replaces the vault", "Sign in and the vendor sends the vault down"],
  ["Forgotten password", "Recovery key shown once, plus the vault file. No email reset in the app", "Usually a reset with the vendor’s account"],
  ["Autofill, iOS, sharing", "Not in this version", "Common"],
  ["Price", "Free APK. Not on the Play Store", "Often a free tier and a paid plan"],
];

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

const envelopeSteps = [
  ["01", "Phone vault", "On the device. Encrypted.", "Never leaves the phone"],
  ["02", "Recovery key", "Optional. Shown once in the app.", ""],
  ["03", "AES-256-GCM", "Data key wrapped by the server KEK.", ""],
  ["04", "Database", "Ciphertext only. Not the vault.", ""],
] as const;

function EnvelopeDiagram() {
  return (
    <ol className="envelope" aria-label="How a saved recovery key is stored">
      {envelopeSteps.map(([serial, title, detail, note]) => (
        <li key={serial}>
          <span className="envelope-serial">{serial}</span>
          <div>
            <strong>{title}</strong>
            <p>{detail}</p>
            {note ? <span className="ledger-status">{note}</span> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

function FaqList() {
  const [open, setOpen] = useState<Set<number>>(new Set());

  function toggle(index: number) {
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  return (
    <div className="faq-list">
      {faqs.map((item, index) => {
        const expanded = open.has(index);
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;
        return (
          <article key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => toggle(index)}
              >
                {item.question}
                <svg className="faq-chevron" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2 4.5 6 8.5 10 4.5" />
                </svg>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="faq-panel"
              data-open={expanded ? "true" : "false"}
            >
              <div className="faq-panel-inner">
                <p>{item.answer}</p>
              </div>
            </div>
          </article>
        );
      })}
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
      <header className="site-nav r-nav-rule">
        <Link className="brand r-wordmark" href="/" aria-label="MuteVault home">
          <BrandMark />
          <span>MuteVault</span>
        </Link>
        <nav className="nav-links r-nav-links" aria-label="Primary navigation">
          <a href="#offline">How it protects</a>
          <a href="#recovery">Recovery</a>
        </nav>
        <Link className="sign-in r-sign-in" href="/login">
          Sign in
          <BrandMark />
        </Link>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <ScrapeAgents />
        <div className="hero-copy">
          <h1 id="hero-title" className="r-headline">
            Passwords with
            <br />
            nowhere to leak.
          </h1>
          <p className="hero-deck r-hero-deck">
            In the AI era, agents roam and scrape the internet like nothing
            before it. Keep your logins off the grid — on your Android phone,
            with no internet permission.
          </p>
          <ScrapeTicker />
        </div>

        <div className="access-pass r-certificate-shell">
          <div className="pass-art">
            <img
              className="seal-plate r-seal-plate"
              src="/brand/seal.svg"
              alt="Engraved MuteVault seal. The vault stays on the phone, with no internet permission."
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
            <Link className="button button-stamp r-stub-cta" href="/login">
              Get MuteVault free
              <Arrow />
            </Link>
            <div className="serial r-serial-block" aria-hidden="true">
              <span>Serial: BV-000001</span>
              <i />
            </div>
          </div>
        </div>
      </section>

      {/* TODO: Add real Android app screenshots when image files exist in this repo. Do not use mock or placeholder screenshots. */}

      <section className="proof-intro r-proof-band" id="offline">
        <img
          className="proof-guilloche r-proof-guilloche"
          src="/brand/trust-waves.svg"
          alt=""
        />
        <div className="proof-intro-copy">
          <h2 className="r-proof-title">Offline. No internet permission.</h2>
          <p className="r-proof-copy">
            The Android vault stays on the phone. It declares no internet
            permission, so it cannot sync or upload logins. A separate website
            account only gates the free APK and can hold an optional recovery
            key. That account is not the vault.
          </p>
        </div>
      </section>

      <section className="utility-section" id="daily">
        <div className="utility-heading">
          <h2>Useful every day. Quiet by design.</h2>
          <p>
            MuteVault handles the small work a password manager should, without
            turning your vault into somebody else&apos;s dataset.
          </p>
        </div>
        <div className="utility-ledger">
          {[
            ["Find", "Search every login instantly, including notes and websites."],
            ["Make", "Generate a strong password when a new account asks for one."],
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
            Android apps must declare internet access. MuteVault does not. Your
            logins, notes, and attached photos stay inside the encrypted
            database on your phone. This website never receives them. Signing
            in here does not sign the app in.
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
            Export a <code>.vault</code> backup, move it with USB, Nearby Share,
            or the folder you choose, then restore it on the next phone.
            Restore replaces the vault. It does not merge.
          </p>
        </div>
      </section>

      <section className="utility-section" id="encryption">
        <div className="encryption-layout">
          <div>
            <h2>Encrypted on the phone.</h2>
            <div className="utility-copy">
              <p>
                What this site does implement is the optional recovery-key copy.
                If you save a key, it is envelope-encrypted with AES-256-GCM. A
                random 256-bit data key encrypts the recovery key, and a
                key-encryption key held on the server wraps that data key, also
                with AES-256-GCM. The database stores ciphertext, not the plaintext
                key. After you sign in, the server can unwrap the envelope and show
                the key to you. That is useful, and it is not zero-knowledge.
                Anyone who can use the server key together with your signed-in
                account can read the stored recovery key. They still cannot read
                the vault, because the vault was never uploaded.
              </p>
              <p>
                The master password is not sent here. There is no email reset
                inside the app. If the master password, the recovery key, and every
                backup are all gone, the vault cannot be opened. We cannot
                reconstruct a file we never had. The{" "}
                <Link href="/privacy">privacy policy</Link> states the same limit.
              </p>
            </div>
          </div>
          <div className="encryption-aside">
            <p>
              The vault on the device is encrypted. This website does not ship
              the Android app, so it does not name the cipher inside the
              on-device database. That algorithm lives in the app. We will not
              guess it here.
            </p>
            <EnvelopeDiagram />
          </div>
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
            MuteVault shows a recovery key once during setup. After{" "}
            <Link href="/login?next=/account">signing in</Link> here, you can
            save an encrypted copy to your website account. The Android vault
            remains offline. The website copy is not a backup of your logins
            and does not move the phone. Keep an offline copy as well. If the
            website is unavailable, the copy you hold is the one that still
            works. Fingerprint is this phone only and is turned off after a
            restore.
          </p>
        </div>
        <Link className="button recovery-action" href="/login?next=/account">
          Protect my recovery key
          <Arrow />
        </Link>
      </section>

      <section className="utility-section" id="compare">
        <div className="utility-heading">
          <h2>MuteVault and cloud password managers.</h2>
          <p>
            A cloud password manager keeps a copy for you and signs your
            devices into it. That suits autofill across platforms and a reset
            you can do in a browser. It also means a copy of the vault exists
            off the phone, and the app needs a network. MuteVault is the other
            arrangement: the phone is the vault, you carry the backup, and a
            lost master password, recovery key, and file together are final.
          </p>
        </div>
        <div className="compare-wrap">
          <table className="compare-table">
            <caption>MuteVault compared with a typical cloud password manager</caption>
            <thead>
              <tr>
                <th scope="col"> </th>
                <th scope="col">MuteVault</th>
                <th scope="col">Typical cloud password manager</th>
              </tr>
            </thead>
            <tbody>
              {compareRows.map(([topic, local, cloud]) => (
                <tr key={topic}>
                  <th scope="row">{topic}</th>
                  <td>{local}</td>
                  <td>{cloud}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="utility-section" id="faq">
        <div className="utility-heading">
          <h2>Questions about the offline vault.</h2>
          <p>
            The Android app is free, offline, and not on the Play Store. The
            website account is separate. Read the{" "}
            <Link href="/terms">terms</Link> before you save a recovery key.
          </p>
        </div>
        <FaqList />
      </section>

      <section className="closing-section">
        <div className="closing-lines" aria-hidden="true" />
        <p className="closing-mark">MuteVault / Android / Free access</p>
        <h2>Put your passwords somewhere the internet cannot reach.</h2>
        <Link className="button button-primary" href="/login">
          Get MuteVault free
          <Arrow />
        </Link>
      </section>

      <SiteFooter />
    </main>
  );
}
