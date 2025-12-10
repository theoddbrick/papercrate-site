import { useState } from 'react';
import { track } from '@vercel/analytics';
import { 
  ChevronDown, 
  Mail, 
  MessageCircle,
  Smartphone,
  HelpCircle,
  Scan,
  Cloud,
  Shield,
  Sparkles,
  Globe,
  Search,
  Camera,
  Image,
  FileText,
  FolderPlus,
  Send,
  Clock,
  CheckCircle2
} from 'lucide-react';
import styles from './Support.module.css';

export default function Support() {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      icon: Camera,
      question: 'How do I add documents to papercrate?',
      answer: 'There are three ways to add documents: (1) Scan with your camera — use VisionKit to capture documents with automatic edge detection and perspective correction, supporting multi-page scans; (2) Import from Photos — select up to 10 images from your photo library; (3) Import from Files — add existing PDFs from the Files app, iCloud Drive, or other storage providers. All documents are stored as searchable PDFs.'
    },
    {
      icon: FileText,
      question: 'What happens to my scanned images?',
      answer: 'All scanned images are converted and stored as PDF files. This means multi-page document scans are combined into a single file, making them easier to manage. The PDF is fully searchable thanks to OCR text extraction, so you can find any document by searching for text within it.'
    },
    {
      icon: Image,
      question: 'Can I import photos I already took?',
      answer: 'Yes! If you previously took photos of documents, you can import them directly from your Photos library. Select up to 10 images at once, and papercrate will convert them into a searchable PDF, extract the text using OCR, and let the AI analyze and categorize the document.'
    },
    {
      icon: Smartphone,
      question: 'What devices support papercrate?',
      answer: 'Papercrate requires iOS 26.1 or later. For full AI features (AI Assistant, smart extraction, and summarization), you need a device with Apple Intelligence: iPhone 15 Pro or later, or iPad with M1 chip or later. Basic scanning and storage work on all compatible devices.'
    },
    {
      icon: MessageCircle,
      question: 'What is the AI Assistant?',
      answer: 'The AI Assistant lets you ask questions about your documents in plain language. For example: "When did I last visit the vet?" or "How much did I spend on groceries this month?" The AI searches your documents and provides instant, contextual answers. You can even ask follow-up questions naturally.'
    },
    {
      icon: Sparkles,
      question: 'How does the AI processing work?',
      answer: 'Papercrate uses Apple\'s Foundation Models — the same on-device AI technology that powers intelligent features across iOS. When you scan a document, the AI analyzes it locally to detect the document type, extract key information (dates, amounts, vendors, line items), generate a summary, and enable natural language search. None of this data is ever sent to external servers.'
    },
    {
      icon: Scan,
      question: 'What types of documents can I store?',
      answer: 'Papercrate handles all types of documents: receipts, invoices, medical records, legal documents, insurance policies, tickets, certificates, vehicle documents, property records, business cards, letters, promotional materials, and more. It\'s not limited to financial documents — any paper document you want to preserve and search can be added.'
    },
    {
      icon: FolderPlus,
      question: 'How do folders and document types work?',
      answer: 'Documents are automatically classified into types (receipts, medical, legal, etc.) based on AI analysis. In addition, you can create custom folders to organize documents your own way — by project, year, client, or any system that works for you. The two systems work together: the AI handles categorization, while folders let you add personal organization.'
    },
    {
      icon: Globe,
      question: 'What languages are supported?',
      answer: 'Papercrate supports 12 languages: English, Chinese (Simplified & Traditional), Japanese, Korean, Spanish, French, German, Italian, Portuguese, Vietnamese, and Thai. You can scan documents in any of these languages, and the app interface adapts to your preference. Cross-language search also works — search in one language, find documents in another.'
    },
    {
      icon: Shield,
      question: 'Is my data private and secure?',
      answer: 'Absolutely. All AI processing happens on-device using Apple Intelligence — your documents are never uploaded to external AI services like ChatGPT or cloud processing servers. Documents sync via your personal iCloud account (encrypted end-to-end by Apple), and only you have access to them. The app works completely offline.'
    },
    {
      icon: Cloud,
      question: 'How does iCloud sync work?',
      answer: 'Papercrate uses iCloud to sync your documents across all your Apple devices. This is your personal, encrypted iCloud storage — the same secure system used by Photos and Notes. Make sure you\'re signed into the same Apple ID on all devices and have iCloud enabled for papercrate in Settings.'
    },
  ];

  const toggleFaq = (index) => {
    const isOpening = openFaq !== index;
    setOpenFaq(isOpening ? index : null);
    
    // Track FAQ opens
    if (isOpening) {
      track('faq_opened', {
        question: faqs[index].question
      });
    }
  };

  const handleContactClick = () => {
    track('contact_click', {
      method: 'email'
    });
  };

  // Generate FAQ structured data
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      {/* React 19 native document metadata - automatically hoisted to <head> */}
      <title>Support & FAQ - papercrate | Help Center</title>
      <meta name="description" content="Get help with papercrate. Find answers to frequently asked questions about document scanning, AI features, iCloud sync, and privacy." />
      <link rel="canonical" href="https://papercrate.app/support" />
      {/* Open Graph */}
      <meta property="og:url" content="https://papercrate.app/support" />
      <meta property="og:title" content="Support & FAQ - papercrate" />
      <meta property="og:description" content="Get help with papercrate. Find answers to frequently asked questions about document scanning, AI features, and more." />
      {/* Twitter */}
      <meta name="twitter:url" content="https://papercrate.app/support" />
      <meta name="twitter:title" content="Support & FAQ - papercrate" />
      <meta name="twitter:description" content="Get help with papercrate. Find answers to frequently asked questions about document scanning, AI features, and more." />
      
      {/* JSON-LD structured data - can be placed anywhere in document */}
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      
      <main className={styles.main}>
      <div className={styles.container}>
        {/* Header */}
        <section className={styles.header}>
          <h1 className={styles.title}>Support & Help</h1>
          <p className={styles.subtitle}>
            Have a question or need assistance? We're here to help you get the most out of papercrate.
          </p>
        </section>

        {/* Contact Section - FIRST (Apple requirement) */}
        <section className={styles.contactHero}>
          <div className={styles.contactHeroContent}>
            <div className={styles.contactHeroIcon}>
              <HelpCircle size={32} />
            </div>
            <h2 className={styles.contactHeroTitle}>Get Help & Support</h2>
            <p className={styles.contactHeroText}>
              Need to ask a question or request support? Contact us directly and we'll respond within 24-48 hours.
            </p>
            
            <a 
              href="mailto:joseph.tsao@papercrate.app?subject=papercrate%20Support%20Request" 
              className={styles.contactButton}
              onClick={handleContactClick}
            >
              <Mail size={20} />
              <span>Contact Support</span>
            </a>
            <p className={styles.contactEmail}>joseph.tsao@papercrate.app</p>
            
            <div className={styles.contactFeatures}>
              <div className={styles.contactFeature}>
                <CheckCircle2 size={16} />
                <span>Ask any question about papercrate</span>
              </div>
              <div className={styles.contactFeature}>
                <CheckCircle2 size={16} />
                <span>Report issues or bugs</span>
              </div>
              <div className={styles.contactFeature}>
                <CheckCircle2 size={16} />
                <span>Request new features</span>
              </div>
              <div className={styles.contactFeature}>
                <Clock size={16} />
                <span>Response within 24-48 hours</span>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className={styles.faqSection}>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
          <p className={styles.faqSubtitle}>
            Find quick answers to common questions below, or contact us for personalized help.
          </p>
          
          <div className={styles.faqList}>
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`${styles.faqItem} ${openFaq === index ? styles.open : ''}`}
              >
                <button 
                  className={styles.faqQuestion}
                  onClick={() => toggleFaq(index)}
                  aria-expanded={openFaq === index}
                >
                  <div className={styles.faqIcon}>
                    <faq.icon size={20} />
                  </div>
                  <span>{faq.question}</span>
                  <ChevronDown className={styles.chevron} size={20} />
                </button>
                <div className={styles.faqAnswer}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Contact CTA */}
        <section className={styles.contactCta}>
          <h2 className={styles.sectionTitle}>Didn't find your answer?</h2>
          <p className={styles.contactText}>
            We're happy to help with any questions, issues, or feedback you have.
          </p>
          <a 
            href="mailto:joseph.tsao@papercrate.app?subject=papercrate%20Support%20Request" 
            className={styles.contactButtonSecondary}
            onClick={handleContactClick}
          >
            <Send size={18} />
            <span>Send us a message</span>
          </a>
        </section>

        {/* App Info */}
        <section className={styles.appInfo}>
          <h2 className={styles.sectionTitle}>App Information</h2>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Current Version</span>
              <span className={styles.infoValue}>2.0</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Requires</span>
              <span className={styles.infoValue}>iOS 26.1+</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>AI Features</span>
              <span className={styles.infoValue}>Apple Intelligence required</span>
            </div>
          </div>
        </section>
      </div>
    </main>
    </>
  );
}

