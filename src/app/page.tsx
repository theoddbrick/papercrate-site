import type { Metadata } from "next";
import Image from "next/image";
import {
  Camera,
  CheckCircle2,
  Cloud,
  CreditCard,
  FileText,
  FolderPlus,
  Globe,
  GraduationCap,
  Home as HomeIcon,
  Image as LucideImage,
  Layers,
  Linkedin,
  Lock,
  Mail,
  MessageSquare,
  Quote,
  Receipt,
  RefreshCw,
  Scale,
  Shield,
  Sparkles,
  Stethoscope,
  Tag,
  Ticket,
  Users,
  XCircle,
  Zap,
} from "lucide-react";
import PrivacyBadge from "@/components/PrivacyBadge/PrivacyBadge";
import BetaBadge from "@/components/BetaBadge/BetaBadge";
import AppStoreBadge from "@/components/AppStoreBadge/AppStoreBadge";
import styles from "@/pages/Home/Home.module.css";

export const metadata: Metadata = {
  title: "papercrate - AI Document Scanner for iOS | On-Device Privacy",
  description:
    "Scan, organize, and search your documents with on-device AI. Powered by Apple Intelligence — your receipts, invoices, and documents stay private. No cloud processing.",
  alternates: {
    canonical: "https://papercrate.app/",
  },
  openGraph: {
    title: "papercrate - AI Document Scanner for iOS",
    description:
      "Scan, organize, and search your documents with on-device AI. Powered by Apple Intelligence — your data stays private.",
    url: "https://papercrate.app/",
  },
  twitter: {
    title: "papercrate - AI Document Scanner for iOS",
    description:
      "Scan, organize, and search your documents with on-device AI. Powered by Apple Intelligence — your data stays private.",
  },
};

export default function Home() {
  const captureMethod = [
    {
      icon: Camera,
      title: "Scan with Camera",
      description:
        "Use your iPhone camera with VisionKit. Auto-detects edges, corrects perspective, and enhances clarity. Multi-page scanning supported.",
    },
    {
      icon: LucideImage,
      title: "Import from Photos",
      description:
        "Select up to 10 images from your photo library. Perfect for documents you've already captured.",
    },
    {
      icon: FileText,
      title: "Import from Files",
      description:
        "Import existing PDFs directly from the Files app, iCloud Drive, or other storage providers.",
    },
  ];

  const features = [
    {
      icon: Sparkles,
      title: "Intelligent Extraction",
      description:
        "AI reads your documents and extracts dates, amounts, vendors, and line items — no manual entry required.",
    },
    {
      icon: Layers,
      title: "Auto-Classification",
      description:
        "Documents are automatically sorted into 10+ types: receipts, invoices, medical, legal, insurance, and more.",
    },
    {
      icon: FolderPlus,
      title: "Custom Folders",
      description:
        "Create your own organization system with folders — by project, year, client, or however you prefer.",
    },
    {
      icon: Globe,
      title: "Multilingual OCR",
      description:
        "Scan documents in 12 languages including English, Chinese, Japanese, Korean, and major European languages.",
    },
    {
      icon: FileText,
      title: "Multi-Page PDFs",
      description:
        "All documents are stored as searchable PDFs. Multi-page scans become a single organized file.",
    },
    {
      icon: Cloud,
      title: "iCloud Sync",
      description:
        "Access documents on all your Apple devices. End-to-end encrypted sync via your personal iCloud.",
    },
  ];

  const aiCapabilities = [
    {
      title: "Ask anything",
      description:
        '"What vaccines did my dog get last year?" — Instant answers from your documents.',
    },
    {
      title: "Natural follow-ups",
      description: '"How much did that cost?" — The AI understands context.',
    },
    {
      title: "Cross-language search",
      description: "Search in English, find documents in Chinese. Language is no barrier.",
    },
  ];

  const supportedLanguages = [
    { code: "🇺🇸", name: "English" },
    { code: "🇨🇳", name: "简体中文" },
    { code: "🇹🇼", name: "繁體中文" },
    { code: "🇯🇵", name: "日本語" },
    { code: "🇰🇷", name: "한국어" },
    { code: "🇪🇸", name: "Español" },
    { code: "🇫🇷", name: "Français" },
    { code: "🇩🇪", name: "Deutsch" },
    { code: "🇮🇹", name: "Italiano" },
    { code: "🇧🇷", name: "Português" },
    { code: "🇻🇳", name: "Tiếng Việt" },
    { code: "🇹🇭", name: "ไทย" },
  ];

  const useCases = [
    { icon: Receipt, text: "Receipts & warranties" },
    { icon: Stethoscope, text: "Medical records" },
    { icon: Scale, text: "Legal documents" },
    { icon: CreditCard, text: "Bills & invoices" },
    { icon: Users, text: "Business cards" },
    { icon: Ticket, text: "Tickets & bookings" },
    { icon: GraduationCap, text: "Certificates" },
    { icon: HomeIcon, text: "Property records" },
    { icon: Mail, text: "Important letters" },
    { icon: Tag, text: "Promotional materials" },
    { icon: FileText, text: "Insurance policies" },
  ];

  const appleTech = [
    { name: "Foundation Models", description: "On-device language understanding" },
    { name: "VisionKit", description: "Document scanning & edge detection" },
    { name: "Vision Framework", description: "Text recognition (OCR)" },
    { name: "SwiftData", description: "Secure local storage" },
    { name: "CloudKit", description: "Private iCloud sync" },
  ];

  const storageFeatures = [
    {
      icon: Lock,
      title: "No Login Required",
      description: "Just download and start scanning. No account creation, no email verification.",
    },
    {
      icon: Zap,
      title: "Completely Free",
      description: "All features including AI analysis are free. No subscriptions, no in-app purchases.",
    },
    {
      icon: Cloud,
      title: "Your Personal iCloud",
      description: "Documents are stored in your private iCloud storage. Only you can access them.",
    },
    {
      icon: RefreshCw,
      title: "Cross-Device Sync",
      description: "Access documents on any iPhone or iPad signed into your Apple ID.",
    },
  ];

  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <PrivacyBadge variant="ai" />
            <h1 className={styles.heroTitle}>
              Capture. Organize.
              <br />
              Find anything.
          </h1>
            <p className={styles.heroSubtitle}>
              Scan any document, ask questions in plain language, and get instant answers. All powered
              by on-device AI that keeps your data completely private.
            </p>
            <div className={styles.heroCta}>
              <AppStoreBadge />
              <span className={styles.heroNote}>
                <Shield size={14} />
                Requires iOS 26.1+ with Apple Intelligence
              </span>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.phoneFrame}>
              <div className={styles.phoneMockupVideo}>
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={styles.heroVideo}
                  aria-label="papercrate app preview"
                >
                  <source
                    src="https://hkbjlhgauf0kvakx.public.blob.vercel-storage.com/public/homescrolling.mp4"
                    type="video/mp4"
                  />
                </video>
              </div>
            </div>
            <span className={styles.heroVideoCaption}>
              Real app footage • Apple Music-inspired design
            </span>
          </div>
        </div>
      </section>

      <section className={styles.problem}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Why another document app?</h2>
          <div className={styles.problemGrid}>
            <div className={styles.problemCard}>
              <div className={styles.problemIcon}>
                <RefreshCw size={24} />
              </div>
              <h3>Paper deteriorates</h3>
              <p>Thermal receipts fade. Important documents get damaged. Physical storage is unreliable.</p>
            </div>
            <div className={styles.problemCard}>
              <div className={styles.problemIcon}>
                <Cloud size={24} />
              </div>
              <h3>Photos aren&rsquo;t searchable</h3>
              <p>Taking photos of documents means losing them in your camera roll, impossible to find later.</p>
            </div>
            <div className={styles.problemCard}>
              <div className={styles.problemIcon}>
                <Shield size={24} />
              </div>
              <h3>Cloud AI sees everything</h3>
              <p>Most apps upload your documents to external servers. Your sensitive data deserves better.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.story}>
        <div className={styles.container}>
          <div className={styles.storyContent}>
            <div className={styles.storyQuote}>
              <Quote size={48} className={styles.quoteIcon} />
              <blockquote className={styles.storyText}>
                <p>
                  It started with a simple problem: I bought a kitchen appliance from a store that only issues
                  paper receipts. &ldquo;Keep this for the 2-year warranty,&rdquo; they said. &ldquo;Take a photo — the ink will
                  fade.&rdquo;
                </p>
                <p>
                  A year later, when I needed that receipt, it was buried somewhere in 20,000 photos.
                  Impossible to find.
                </p>
                <p>
                  The same thing happened with my dog&rsquo;s vet visits. Every time I needed to check when he last
                  got vaccinated or what supplements I bought, I&rsquo;d realize I threw away the receipt. Again.
                </p>
                <p className={styles.storyHighlight}>
                  The possibilities are endless — and so was my frustration. I wanted a personal document
                  assistant I could just <em>ask</em>. &ldquo;When did I last visit the vet?&rdquo; &ldquo;What was the warranty
                  period for my TV?&rdquo;
                </p>
                <p>
                  When Apple announced on-device AI with Foundation Models, I knew this was the moment. I could
                  build exactly what I needed — with all the intelligence of modern AI, but without sending my
                  sensitive documents to the cloud.
                </p>
              </blockquote>
            </div>
            <div className={styles.storyAuthor}>
              <div className={styles.authorInfo}>
                <Image
                  src="/joseph-headshot.jpg"
                  alt="Joseph Tsao"
                  className={styles.authorAvatar}
                  width={400}
                  height={400}
                  priority={false}
                />
                <div className={styles.authorDetails}>
                  <span className={styles.authorName}>Joseph Tsao</span>
                  <span className={styles.authorTitle}>Creator of papercrate</span>
                  <a
                    href="https://www.linkedin.com/in/joseph-tsao/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.authorLinkedin}
                  >
                    <Linkedin size={16} />
                    <span>Connect on LinkedIn</span>
                  </a>
                </div>
              </div>
              <div className={styles.builtWith}>
                <span className={styles.builtWithLabel}>Built with</span>
                <div className={styles.builtWithLogos}>
                  <span className={styles.builtWithItem}>
                    <span className={styles.cursorLogo}>⌘</span>
                    Cursor
                  </span>
                  <span className={styles.builtWithDivider}>+</span>
                  <span className={styles.builtWithItem}>
                    <span className={styles.claudeLogo}>✦</span>
                    Claude Opus 4.5
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.capture}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Three ways to capture</h2>
          <p className={styles.sectionSubtitle}>
            Every document is stored as a searchable PDF — even multi-page scans become a single file
          </p>
          <div className={styles.captureLayout}>
            <div className={styles.capturePhoneWrapper}>
              <div className={styles.capturePhone}>
                <Image
                  src="/screenshot-docscan.jpg"
                  alt="VisionKit camera scanning a document with automatic edge detection"
                  width={1170}
                  height={2532}
                  className={styles.fullImage}
                  priority={false}
                />
              </div>
              <span className={styles.capturePhoneCaption}>
                <Camera size={14} />
                VisionKit auto-detects edges
              </span>
            </div>
            <div className={styles.captureGrid}>
              {captureMethod.map((method) => (
                <div key={method.title} className={styles.captureCard}>
                  <div className={styles.captureIcon}>
                    <method.icon size={28} />
                  </div>
                  <h3>{method.title}</h3>
                  <p>{method.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.aiAssistant}>
        <div className={styles.container}>
          <div className={styles.aiContent}>
            <div className={styles.aiText}>
              <div className={styles.aiBadge}>
                <MessageSquare size={14} />
                <span>AI Assistant</span>
              </div>
              <h2 className={styles.aiTitle}>Ask your documents anything</h2>
              <p className={styles.aiDescription}>
                Stop searching through folders. Just ask in plain language and get instant, accurate answers from
                your entire document library.
              </p>
              <div className={styles.aiCapabilities}>
                {aiCapabilities.map((cap) => (
                  <div key={cap.title} className={styles.aiCapability}>
                    <CheckCircle2 size={18} className={styles.aiCheckIcon} />
                    <div>
                      <strong>{cap.title}</strong>
                      <p>{cap.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.aiDisclaimer}>
                <XCircle size={14} />
                <span>
                  We never send your documents to cloud AI models. All analysis runs on-device with Apple
                  Intelligence.
                </span>
              </div>
            </div>
            <div className={styles.aiVisual}>
              <div className={styles.aiVideoFrame}>
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={styles.aiVideo}
                  aria-label="papercrate AI chat preview"
                >
                  <source src="/screenshot-ai-analysis.png" type="video/mp4" />
                </video>
              </div>
              <span className={styles.aiVideoCaption}>
                Ask questions, get instant answers from your docs
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.features}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Everything you need to go paperless</h2>
            <p className={styles.sectionSubtitle}>
              Private by design. Built on Apple Intelligence. Ready for your everyday documents.
            </p>
          </div>
          <div className={styles.featureGrid}>
            {features.map((feature) => (
              <div key={feature.title} className={styles.featureCard}>
                <div className={styles.featureIcon}>
                  <feature.icon size={22} />
                </div>
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.useCases}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Built for all your documents</h2>
            <p className={styles.sectionSubtitle}>
              From receipts to medical records, everything is searchable and organized.
            </p>
          </div>
          <div className={styles.useCaseGrid}>
            {useCases.map((item) => (
              <div key={item.text} className={styles.useCaseCard}>
                <item.icon size={18} />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.languages}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Speak any language</h2>
          <p className={styles.sectionSubtitle}>
            Multilingual OCR and search — scan in one language, ask in another.
          </p>
          <div className={styles.languageGrid}>
            {supportedLanguages.map((lang) => (
              <div key={lang.name} className={styles.languageCard}>
                <span className={styles.languageFlag}>{lang.code}</span>
                <span className={styles.languageName}>{lang.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.trust}>
        <div className={styles.container}>
          <div className={styles.trustContent}>
            <PrivacyBadge variant="privacy" />
            <h2 className={styles.sectionTitle}>Privacy by default</h2>
            <p className={styles.sectionSubtitle}>
              We never upload your documents to cloud AI. Everything runs on-device with Apple Intelligence.
            </p>
            <div className={styles.trustGrid}>
              <div className={styles.trustCard}>
                <Shield size={18} />
                <div>
                  <h3>Zero cloud processing</h3>
                  <p>AI runs locally; documents stay on your device.</p>
                </div>
              </div>
              <div className={styles.trustCard}>
                <Lock size={18} />
                <div>
                  <h3>Private iCloud sync</h3>
                  <p>End-to-end encrypted via your Apple ID.</p>
                </div>
              </div>
              <div className={styles.trustCard}>
                <Users size={18} />
                <div>
                  <h3>No accounts</h3>
                  <p>Download and start scanning; no signup needed.</p>
                </div>
              </div>
            </div>
            <BetaBadge />
          </div>
          <div className={styles.trustVisual}>
            <Image
              src="/screenshot-sync-devices.png"
              alt="papercrate sync across devices"
              width={1600}
              height={900}
              className={styles.fullImage}
              priority={false}
            />
          </div>
        </div>
      </section>

      <section className={styles.appleTech}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Built on Apple technologies</h2>
            <p className={styles.sectionSubtitle}>
              Modern Apple frameworks keep your data secure and local.
            </p>
          </div>
          <div className={styles.techGrid}>
            {appleTech.map((tech) => (
              <div key={tech.name} className={styles.techCard}>
                <h3>{tech.name}</h3>
                <p>{tech.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.storage}>
        <div className={styles.container}>
          <div className={styles.storageGrid}>
            {storageFeatures.map((item) => (
              <div key={item.title} className={styles.storageCard}>
                <div className={styles.storageIcon}>
                  <item.icon size={18} />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.callToAction}>
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <div>
              <h2>Ready to reclaim your documents?</h2>
              <p>Scan, organize, and ask anything — all on your device, with zero cloud processing.</p>
            </div>
            <AppStoreBadge />
          </div>
        </div>
      </section>
      </main>
  );
}
