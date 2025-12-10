import type { Metadata } from "next";
import styles from "@/pages/Privacy/Privacy.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy - papercrate | Your Data Stays Private",
  description:
    "papercrate privacy policy. Learn how we protect your documents with on-device AI processing. No cloud uploads, minimal telemetry, and your documents stay on your device.",
  alternates: {
    canonical: "https://papercrate.app/privacy",
  },
  openGraph: {
    title: "Privacy Policy - papercrate",
    description:
      "Learn how papercrate protects your documents with on-device AI. No cloud uploads, minimal telemetry, and your documents stay on your device.",
    url: "https://papercrate.app/privacy",
  },
  twitter: {
    title: "Privacy Policy - papercrate",
    description:
      "Learn how papercrate protects your documents with on-device AI. No cloud uploads, minimal telemetry, and your documents stay on your device.",
  },
};

export default function PrivacyPage() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <article className={styles.content}>
          <header className={styles.header}>
            <h1>Privacy Policy</h1>
            <p className={styles.lastUpdated}>Last updated: December 10, 2025</p>
          </header>

          <section className={styles.section}>
            <h2>Overview</h2>
            <p>
              Papercrate (&quot;we&quot;, &quot;our&quot;, or &quot;the app&quot;) is designed with privacy as a
              core principle. We believe your personal documents should remain personal. This privacy policy
              explains how we handle your data — we keep documents on your device, and we collect only minimal,
              non-linked performance telemetry described below.
            </p>
            <div className={styles.highlight}>
              <strong>The short version:</strong> Your documents stay on your device. We don&apos;t have access
              to them, and we can&apos;t see them. All AI processing happens locally on your iPhone or iPad
              using Apple Intelligence. We collect limited, non-linked performance telemetry to keep the app
              reliable (see “Performance Telemetry”).
            </div>
          </section>

          <section className={styles.section}>
            <h2>Information We Don&apos;t Collect</h2>
            <p>Papercrate does NOT collect, store, or transmit:</p>
            <ul>
              <li>Your scanned documents or their contents</li>
              <li>Photos or images you import into the app</li>
              <li>Text extracted from documents (OCR data)</li>
              <li>AI-generated summaries or categorizations</li>
              <li>Personal information from business cards or IDs</li>
              <li>Financial information from receipts or invoices</li>
              <li>Advertising identifiers, precise location, or tracking data</li>
              <li>Account identifiers or other personal identifiers</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Performance Telemetry</h2>
            <p>
              To monitor reliability and improve quality, we collect limited performance telemetry. This includes
              session and event identifiers, timestamps, device type, operating system version, app version,
              locale, performance and latency metrics, error indicators, thermal state, and quality scores. We do
              not collect account identifiers, precise location, advertising identifiers, or other personal
              identifiers, and we do not link telemetry to your identity. IP addresses are not retained.
              Telemetry is not used for tracking or advertising and is not sold.
            </p>
            <p>
              Telemetry is stored with Supabase as our service provider under appropriate safeguards. Retention:
              up to 180 days, after which data is deleted or aggregated. Data is encrypted in transit and access
              is restricted. For questions or deletion requests, contact{" "}
              <a href="mailto:support@papercrate.app">support@papercrate.app</a>.
            </p>
          </section>

          <section className={styles.section}>
            <h2>On-Device Processing</h2>
            <p>
              All intelligent features in papercrate are powered by <strong>Apple Intelligence</strong>, which
              runs entirely on your device. This includes:
            </p>
            <ul>
              <li>
                <strong>Document scanning</strong> — Uses your device&apos;s camera and VisionKit
              </li>
              <li>
                <strong>Text recognition (OCR)</strong> — Processed locally using the Vision framework
              </li>
              <li>
                <strong>Document classification</strong> — AI categorization happens on-device
              </li>
              <li>
                <strong>Field extraction</strong> — Dates, amounts, and vendor names extracted locally
              </li>
              <li>
                <strong>Summarization</strong> — AI summaries generated on your device
              </li>
            </ul>
            <p>
              Unlike cloud-based AI services (such as ChatGPT, Google AI, or similar), your documents are never
              uploaded to external servers for processing.
            </p>
          </section>

          <section className={styles.section}>
            <h2>iCloud Sync</h2>
            <p>
              If you enable iCloud sync, your documents are stored in your personal iCloud account. This is
              managed entirely by Apple and protected by your Apple ID credentials. Key points:
            </p>
            <ul>
              <li>Documents are encrypted end-to-end by Apple</li>
              <li>Only you can access your documents (using your Apple ID)</li>
              <li>Papercrate developers have no access to your iCloud data</li>
              <li>You can disable iCloud sync at any time in Settings</li>
              <li>Disabling sync keeps documents stored only on your device</li>
            </ul>
            <p>
              For more information about iCloud security, see{" "}
              <a
                href="https://support.apple.com/en-us/HT202303"
                target="_blank"
                rel="noopener noreferrer"
              >
                Apple&apos;s iCloud security overview
              </a>
              .
            </p>
          </section>

          <section className={styles.section}>
            <h2>Data Storage</h2>
            <p>
              All your documents and associated data are stored locally on your device using Apple&apos;s
              SwiftData framework. This data is:
            </p>
            <ul>
              <li>Protected by your device passcode and Face ID/Touch ID</li>
              <li>Encrypted at rest by iOS</li>
              <li>Not accessible to other apps on your device</li>
              <li>Deleted when you uninstall the app (unless backed up to iCloud)</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Third-Party Services</h2>
            <p>
              Papercrate does not integrate with any third-party advertising or tracking services. We do not:
            </p>
            <ul>
              <li>Use advertising SDKs</li>
              <li>Display advertisements</li>
              <li>Share data with marketing partners</li>
              <li>Use crash reporting services that transmit document data</li>
            </ul>
            <p>
              We use Supabase solely as a service provider to store the limited, non-linked performance telemetry
              described above. Telemetry is not used for tracking or advertising.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Children&apos;s Privacy</h2>
            <p>
              Papercrate does not knowingly collect any information from children under 13. Since we don&apos;t
              collect personal information from any users, this policy applies equally to users of all ages.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Changes to This Policy</h2>
            <p>
              We may update this privacy policy from time to time. We will notify you of any changes by posting
              the new policy on this page and updating the &quot;Last updated&quot; date. We encourage you to
              review this policy periodically.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Contact Us</h2>
            <p>
              If you have any questions about this privacy policy or our practices, please contact us at:
            </p>
            <p className={styles.contactEmail}>
              <a href="mailto:support@papercrate.app">support@papercrate.app</a>
            </p>
          </section>

          <section className={styles.section}>
            <h2>Your Rights</h2>
            <p>
              Since we don&apos;t collect your personal data, traditional data rights (access, deletion,
              portability) are handled directly on your device:
            </p>
            <ul>
              <li>
                <strong>Access:</strong> All your data is in the app — you have full access
              </li>
              <li>
                <strong>Deletion:</strong> Delete documents anytime within the app, or uninstall to remove all
                data
              </li>
              <li>
                <strong>Portability:</strong> Export/share documents using the built-in share feature
              </li>
            </ul>
          </section>
        </article>
      </div>
    </main>
  );
}

