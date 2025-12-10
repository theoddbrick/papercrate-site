import { 
  Sparkles, 
  Cloud, 
  Shield, 
  Clock,
  Receipt,
  FileText,
  CreditCard,
  Mail,
  Tag,
  CheckCircle2,
  XCircle,
  Smartphone,
  Users,
  FolderPlus,
  MessageSquare,
  Globe,
  Layers,
  ContactRound,
  Camera,
  Image,
  FileUp,
  Stethoscope,
  Scale,
  Ticket,
  GraduationCap,
  Car,
  Home as HomeIcon,
  Cpu,
  Quote,
  Linkedin,
  Lock,
  Zap,
  RefreshCw
} from 'lucide-react';
import FeatureCard from '../../components/FeatureCard/FeatureCard';
import PrivacyBadge from '../../components/PrivacyBadge/PrivacyBadge';
import BetaBadge from '../../components/BetaBadge/BetaBadge';
import AppStoreBadge from '../../components/AppStoreBadge/AppStoreBadge';
import styles from './Home.module.css';

export default function Home() {
  const captureMethod = [
    {
      icon: Camera,
      title: 'Scan with Camera',
      description: 'Use your iPhone camera with VisionKit. Auto-detects edges, corrects perspective, and enhances clarity. Multi-page scanning supported.'
    },
    {
      icon: Image,
      title: 'Import from Photos',
      description: 'Select up to 10 images from your photo library. Perfect for documents you\'ve already captured.'
    },
    {
      icon: FileUp,
      title: 'Import from Files',
      description: 'Import existing PDFs directly from the Files app, iCloud Drive, or other storage providers.'
    }
  ];

  const features = [
    {
      icon: Sparkles,
      title: 'Intelligent Extraction',
      description: 'AI reads your documents and extracts dates, amounts, vendors, and line items — no manual entry required.'
    },
    {
      icon: Layers,
      title: 'Auto-Classification',
      description: 'Documents are automatically sorted into 10+ types: receipts, invoices, medical, legal, insurance, and more.'
    },
    {
      icon: FolderPlus,
      title: 'Custom Folders',
      description: 'Create your own organization system with folders — by project, year, client, or however you prefer.'
    },
    {
      icon: Globe,
      title: 'Multilingual OCR',
      description: 'Scan documents in 12 languages including English, Chinese, Japanese, Korean, and major European languages.'
    },
    {
      icon: FileText,
      title: 'Multi-Page PDFs',
      description: 'All documents are stored as searchable PDFs. Multi-page scans become a single organized file.'
    },
    {
      icon: Cloud,
      title: 'iCloud Sync',
      description: 'Access documents on all your Apple devices. End-to-end encrypted sync via your personal iCloud.'
    }
  ];

  const aiCapabilities = [
    { 
      title: 'Ask anything',
      description: '"What vaccines did my dog get last year?" — Instant answers from your documents.'
    },
    { 
      title: 'Natural follow-ups',
      description: '"How much did that cost?" — The AI understands context.'
    },
    { 
      title: 'Cross-language search',
      description: 'Search in English, find documents in Chinese. Language is no barrier.'
    }
  ];

  const supportedLanguages = [
    { code: '🇺🇸', name: 'English' },
    { code: '🇨🇳', name: '简体中文' },
    { code: '🇹🇼', name: '繁體中文' },
    { code: '🇯🇵', name: '日本語' },
    { code: '🇰🇷', name: '한국어' },
    { code: '🇪🇸', name: 'Español' },
    { code: '🇫🇷', name: 'Français' },
    { code: '🇩🇪', name: 'Deutsch' },
    { code: '🇮🇹', name: 'Italiano' },
    { code: '🇧🇷', name: 'Português' },
    { code: '🇻🇳', name: 'Tiếng Việt' },
    { code: '🇹🇭', name: 'ไทย' },
  ];

  const useCases = [
    { icon: Receipt, text: 'Receipts & warranties' },
    { icon: Stethoscope, text: 'Medical records' },
    { icon: Scale, text: 'Legal documents' },
    { icon: CreditCard, text: 'Bills & invoices' },
    { icon: ContactRound, text: 'Business cards' },
    { icon: Ticket, text: 'Tickets & bookings' },
    { icon: GraduationCap, text: 'Certificates' },
    { icon: Car, text: 'Vehicle documents' },
    { icon: HomeIcon, text: 'Property records' },
    { icon: Mail, text: 'Important letters' },
    { icon: Tag, text: 'Promotional materials' },
    { icon: FileText, text: 'Insurance policies' },
  ];

  const appleTech = [
    { name: 'Foundation Models', description: 'On-device language understanding' },
    { name: 'VisionKit', description: 'Document scanning & edge detection' },
    { name: 'Vision Framework', description: 'Text recognition (OCR)' },
    { name: 'SwiftData', description: 'Secure local storage' },
    { name: 'CloudKit', description: 'Private iCloud sync' },
  ];

  const storageFeatures = [
    {
      icon: Lock,
      title: 'No Login Required',
      description: 'Just download and start scanning. No account creation, no email verification.'
    },
    {
      icon: Zap,
      title: 'Completely Free',
      description: 'All features including AI analysis are free. No subscriptions, no in-app purchases.'
    },
    {
      icon: Cloud,
      title: 'Your Personal iCloud',
      description: 'Documents are stored in your private iCloud storage. Only you can access them.'
    },
    {
      icon: RefreshCw,
      title: 'Cross-Device Sync',
      description: 'Access documents on any iPhone or iPad signed into your Apple ID.'
    }
  ];

  return (
    <>
      {/* React 19 native document metadata - automatically hoisted to <head> */}
      <title>papercrate - AI Document Scanner for iOS | On-Device Privacy</title>
      <meta name="description" content="Scan, organize, and search your documents with on-device AI. Powered by Apple Intelligence — your receipts, invoices, and documents stay private. No cloud processing." />
      <link rel="canonical" href="https://papercrate.app/" />
      {/* Open Graph */}
      <meta property="og:url" content="https://papercrate.app/" />
      <meta property="og:title" content="papercrate - AI Document Scanner for iOS" />
      <meta property="og:description" content="Scan, organize, and search your documents with on-device AI. Powered by Apple Intelligence — your data stays private." />
      {/* Twitter */}
      <meta name="twitter:url" content="https://papercrate.app/" />
      <meta name="twitter:title" content="papercrate - AI Document Scanner for iOS" />
      <meta name="twitter:description" content="Scan, organize, and search your documents with on-device AI. Powered by Apple Intelligence — your data stays private." />
      
      <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <PrivacyBadge variant="ai" />
            <h1 className={styles.heroTitle}>
              Capture. Organize.<br />Find anything.
            </h1>
            <p className={styles.heroSubtitle}>
              Scan any document, ask questions in plain language, and get instant answers. 
              All powered by on-device AI that keeps your data completely private.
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

      {/* Problem Section */}
      <section className={styles.problem}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Why another document app?</h2>
          <div className={styles.problemGrid}>
            <div className={styles.problemCard}>
              <div className={styles.problemIcon}>
                <Clock size={24} />
              </div>
              <h3>Paper deteriorates</h3>
              <p>Thermal receipts fade. Important documents get damaged. Physical storage is unreliable.</p>
            </div>
            <div className={styles.problemCard}>
              <div className={styles.problemIcon}>
                <Smartphone size={24} />
              </div>
              <h3>Photos aren't searchable</h3>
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

      {/* Creator Story Section - NEW */}
      <section className={styles.story}>
        <div className={styles.container}>
          <div className={styles.storyContent}>
            <div className={styles.storyQuote}>
              <Quote size={48} className={styles.quoteIcon} />
              <blockquote className={styles.storyText}>
                <p>
                  It started with a simple problem: I bought a kitchen appliance from a store that only 
                  issues paper receipts. "Keep this for the 2-year warranty," they said. "Take a photo — 
                  the ink will fade."
                </p>
                <p>
                  A year later, when I needed that receipt, it was buried somewhere in 20,000 photos. 
                  Impossible to find.
                </p>
                <p>
                  The same thing happened with my dog's vet visits. Every time I needed to check when 
                  he last got vaccinated or what supplements I bought, I'd realize I threw away the 
                  receipt. Again.
                </p>
                <p className={styles.storyHighlight}>
                  The possibilities are endless — and so was my frustration. I wanted a personal document 
                  assistant I could just <em>ask</em>. "When did I last visit the vet?" "What was the 
                  warranty period for my TV?"
                </p>
                <p>
                  When Apple announced on-device AI with Foundation Models, I knew this was the moment. 
                  I could build exactly what I needed — with all the intelligence of modern AI, but 
                  without sending my sensitive documents to the cloud.
                </p>
              </blockquote>
            </div>
            <div className={styles.storyAuthor}>
              <div className={styles.authorInfo}>
                <img 
                  src="/joseph-headshot.jpg" 
                  alt="Joseph Tsao" 
                  className={styles.authorAvatar}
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

      {/* Capture Methods Section */}
      <section className={styles.capture}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Three ways to capture</h2>
          <p className={styles.sectionSubtitle}>
            Every document is stored as a searchable PDF — even multi-page scans become a single file
          </p>
          <div className={styles.captureLayout}>
            <div className={styles.capturePhoneWrapper}>
              <div className={styles.capturePhone}>
                <img 
                  src="/screenshot-docscan.jpg" 
                  alt="VisionKit camera scanning a document with automatic edge detection"
                  loading="lazy"
                />
              </div>
              <span className={styles.capturePhoneCaption}>
                <Camera size={14} />
                VisionKit auto-detects edges
              </span>
            </div>
          <div className={styles.captureGrid}>
            {captureMethod.map((method, index) => (
              <div key={index} className={styles.captureCard}>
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

      {/* AI Assistant Section */}
      <section className={styles.aiAssistant}>
        <div className={styles.container}>
          <div className={styles.aiContent}>
            <div className={styles.aiText}>
              <div className={styles.aiBadge}>
                <MessageSquare size={14} />
                <span>AI Assistant</span>
              </div>
              <h2 className={styles.aiTitle}>
                Ask your documents anything
              </h2>
              <p className={styles.aiDescription}>
                Stop searching through folders. Just ask in plain language and get instant, 
                accurate answers from your entire document library.
              </p>
              <div className={styles.aiCapabilities}>
                {aiCapabilities.map((cap, index) => (
                  <div key={index} className={styles.aiCapability}>
                    <CheckCircle2 size={18} className={styles.aiCheckIcon} />
                    <div>
                      <strong>{cap.title}</strong>
                      <p>{cap.description}</p>
                    </div>
                  </div>
                ))}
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
                >
                  <source 
                    src="https://hkbjlhgauf0kvakx.public.blob.vercel-storage.com/public/aiconvo.mp4" 
                    type="video/mp4" 
                  />
                </video>
              </div>
              <span className={styles.aiVideoCaption}>
                Real conversation • "When did I buy my toothbrush?"
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* AI Processing Flow Section */}
      <section className={styles.aiProcessing}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitleLight}>See the AI in action</h2>
          <p className={styles.sectionSubtitleLight}>
            Watch a real document get scanned, analyzed, and organized — all in seconds
          </p>
          <div className={styles.processingVideoWrapper}>
            <div className={styles.processingVideoFrame}>
              <video
                autoPlay
                loop
                muted
                playsInline
                className={styles.processingVideo}
              >
                <source 
                  src="https://hkbjlhgauf0kvakx.public.blob.vercel-storage.com/public/Fullprocess6x.mp4" 
                  type="video/mp4" 
                />
              </video>
            </div>
            <div className={styles.processingSteps}>
              <div className={styles.processingStepLabel}>
                <span className={styles.processingNumber}>1</span>
                <span>Scan with camera</span>
              </div>
              <div className={styles.processingStepLabel}>
                <span className={styles.processingNumber}>2</span>
                <span>AI analyzes content</span>
              </div>
              <div className={styles.processingStepLabel}>
                <span className={styles.processingNumber}>3</span>
                <span>Auto-categorized & saved</span>
              </div>
            </div>
            <span className={styles.processingCaption}>
              Real footage • 6× speed • Full process in seconds
            </span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Powerful features</h2>
          <p className={styles.sectionSubtitle}>
            Everything you need to manage any type of document
          </p>
          <div className={styles.featuresLayout}>
            <div className={styles.featuresShowcase}>
              <div className={styles.featuresPhone}>
                <img 
                  src="/screenshot-line-items.png" 
                  alt="AI extracting individual line items from a receipt including product names, quantities, and prices"
                  loading="lazy"
                />
              </div>
              <div className={styles.featuresShowcaseCaption}>
                <Sparkles size={16} />
                <span>AI extracts every line item with prices</span>
              </div>
            </div>
          <div className={styles.featuresGrid}>
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                className={`animate-fade-in-up stagger-${index + 1}`}
              />
            ))}
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className={styles.useCases}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>For every document in your life</h2>
          <p className={styles.sectionSubtitle}>
            Not just receipts — papercrate handles all your important papers
          </p>
          <div className={styles.useCasesGrid}>
            {useCases.map((useCase, index) => (
              <div key={index} className={styles.useCaseItem}>
                <useCase.icon size={20} />
                <span>{useCase.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Multilingual Section */}
      <section className={styles.multilingual}>
        <div className={styles.container}>
          <div className={styles.multilingualContent}>
            <Globe size={40} className={styles.globeIcon} />
            <h2 className={styles.multilingualTitle}>Works in your language</h2>
            <p className={styles.multilingualDescription}>
              Scan documents in any supported language. Search in one language, find results in another. 
              The AI understands context across languages.
            </p>
            <div className={styles.languageGrid}>
              {supportedLanguages.map((lang, index) => (
                <div key={index} className={styles.languageItem}>
                  <span className={styles.languageFlag}>{lang.code}</span>
                  <span className={styles.languageName}>{lang.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Your Storage Section - Enhanced */}
      <section className={styles.storage}>
        <div className={styles.container}>
          <div className={styles.storageHeader}>
            <h2 className={styles.sectionTitle}>Your documents. Your iCloud. Your control.</h2>
            <p className={styles.sectionSubtitle}>
              No accounts to create. No subscriptions to manage. No third parties accessing your data.
            </p>
          </div>
          
          <div className={styles.storageGrid}>
            {storageFeatures.map((feature, index) => (
              <div key={index} className={styles.storageCard}>
                <div className={styles.storageIcon}>
                  <feature.icon size={24} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>

          <div className={styles.storageSyncShowcase}>
            <img 
              src="/screenshot-sync-devices.png" 
              alt="Papercrate syncing documents across multiple iOS devices through iCloud"
              loading="lazy"
              className={styles.syncImage}
            />
            <p className={styles.diagramCaption}>
              Documents sync through your personal iCloud account — the same secure, end-to-end 
              encrypted storage used by Photos and Notes. No one else can access your data.
            </p>
          </div>
        </div>
      </section>

      {/* Privacy & Tech Section */}
      <section className={styles.privacy}>
        <div className={styles.container}>
          <div className={styles.privacyContent}>
            <div className={styles.privacyText}>
              <PrivacyBadge />
              <h2 className={styles.privacyTitle}>
                Powered by Apple Intelligence
              </h2>
              <p className={styles.privacyDescription}>
                Papercrate uses Apple's <strong>Foundation Models</strong> — the same on-device AI 
                technology that powers intelligent features across iOS. All processing happens 
                locally on your device. Your documents are never uploaded to external AI services.
              </p>
              <ul className={styles.privacyList}>
                <li>
                  <XCircle className={styles.iconNo} size={20} />
                  <span>No external AI services (no ChatGPT, no cloud processing)</span>
                </li>
                <li>
                  <XCircle className={styles.iconNo} size={20} />
                  <span>No document uploads to third-party servers</span>
                </li>
                <li>
                  <CheckCircle2 className={styles.iconYes} size={20} />
                  <span>100% on-device processing with Apple Intelligence</span>
                </li>
                <li>
                  <CheckCircle2 className={styles.iconYes} size={20} />
                  <span>Works completely offline</span>
                </li>
              </ul>
            </div>
            <div className={styles.privacyVisual}>
              <div className={styles.techStack}>
                <div className={styles.techHeader}>
                  <Cpu size={20} />
                  <span>Built with Apple Technologies</span>
                </div>
                <div className={styles.techList}>
                  {appleTech.map((tech, index) => (
                    <div key={index} className={styles.techItem}>
                      <strong>{tech.name}</strong>
                      <span>{tech.description}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Download papercrate free</h2>
            <p className={styles.ctaDescription}>
              Scan, organize, and search your documents with AI that respects your privacy.
              Available now on the App Store.
            </p>
            <div className={styles.ctaButtons}>
              <AppStoreBadge />
              <BetaBadge variant="compact" className={styles.ctaSecondary} />
            </div>
            <p className={styles.ctaNote}>
              No account required • Completely free • All features included
            </p>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
