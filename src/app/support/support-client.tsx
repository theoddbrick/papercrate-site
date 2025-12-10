"use client";

import { useState } from "react";
import {
  Camera,
  CheckCircle2,
  ChevronDown,
  Cloud,
  FileText,
  FolderPlus,
  Globe,
  HelpCircle,
  Image,
  Mail,
  MessageCircle,
  Scan,
  Search,
  Send,
  Shield,
  Smartphone,
  Sparkles,
  Tag,
} from "lucide-react";
import styles from "@/pages/Support/Support.module.css";

export default function SupportClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      icon: Camera,
      question: "How do I add documents to papercrate?",
      answer:
        "There are three ways to add documents: (1) Scan with your camera — use VisionKit to capture documents with automatic edge detection and perspective correction, supporting multi-page scans; (2) Import from Photos — select up to 10 images from your photo library; (3) Import from Files — add existing PDFs from the Files app, iCloud Drive, or other storage providers. All documents are stored as searchable PDFs.",
    },
    {
      icon: FileText,
      question: "What happens to my scanned images?",
      answer:
        "All scanned images are converted and stored as PDF files. This means multi-page document scans are combined into a single file, making them easier to manage. The PDF is fully searchable thanks to OCR text extraction, so you can find any document by searching for text within it.",
    },
    {
      icon: Image,
      question: "Can I import photos I already took?",
      answer:
        "Yes! If you previously took photos of documents, you can import them directly from your Photos library. Select up to 10 images at once, and papercrate will convert them into a searchable PDF, extract the text using OCR, and let the AI analyze and categorize the document.",
    },
    {
      icon: Smartphone,
      question: "What devices support papercrate?",
      answer:
        "Papercrate requires iOS 26.1 or later. For full AI features (AI Assistant, smart extraction, and summarization), you need a device with Apple Intelligence: iPhone 15 Pro or later, or iPad with M1 chip or later. Basic scanning and storage work on all compatible devices.",
    },
    {
      icon: MessageCircle,
      question: "What is the AI Assistant?",
      answer:
        'The AI Assistant lets you ask questions about your documents in plain language. For example: "When did I last visit the vet?" or "How much did I spend on groceries this month?" The AI searches your documents and provides instant, contextual answers. You can even ask follow-up questions naturally.',
    },
    {
      icon: Sparkles,
      question: "How does the AI processing work?",
      answer:
        "Papercrate uses Apple's Foundation Models — the same on-device AI technology that powers intelligent features across iOS. When you scan a document, the AI analyzes it locally to detect the document type, extract key information (dates, amounts, vendors, line items), generate a summary, and enable natural language search. None of this data is ever sent to external servers.",
    },
    {
      icon: Scan,
      question: "What types of documents can I store?",
      answer:
        "Papercrate handles all types of documents: receipts, invoices, medical records, legal documents, insurance policies, tickets, certificates, vehicle documents, property records, business cards, letters, promotional materials, and more. It's not limited to financial documents — any paper document you want to preserve and search can be added.",
    },
    {
      icon: FolderPlus,
      question: "How do folders and document types work?",
      answer:
        "Documents are automatically classified into types (receipts, medical, legal, etc.) based on AI analysis. In addition, you can create custom folders to organize documents your own way — by project, year, client, or any system that works for you. The two systems work together: the AI handles categorization, while folders let you add personal organization.",
    },
    {
      icon: Globe,
      question: "What languages are supported?",
      answer:
        "Papercrate supports 12 languages: English, Chinese (Simplified & Traditional), Japanese, Korean, Spanish, French, German, Italian, Portuguese, Vietnamese, and Thai. You can scan documents in any of these languages, and the app interface adapts to your preference. Cross-language search also works — search in one language, find documents in another.",
    },
    {
      icon: Shield,
      question: "Is my data private and secure?",
      answer:
        "Absolutely. All AI processing happens on-device using Apple Intelligence — your documents are never uploaded to external AI services like ChatGPT or cloud processing servers. Documents sync via your personal iCloud account (encrypted end-to-end by Apple), and only you have access to them. The app works completely offline.",
    },
    {
      icon: Cloud,
      question: "How does iCloud sync work?",
      answer:
        "Papercrate uses iCloud to sync your documents across all your Apple devices. This is your personal, encrypted iCloud storage — the same secure system used by Photos and Notes. Make sure you're signed into the same Apple ID on all devices and have iCloud enabled for papercrate in Settings.",
    },
  ];

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const toggleFaq = (index: number) => {
    const isOpening = openFaq !== index;
    setOpenFaq(isOpening ? index : null);
  };

  return (
    <main className={styles.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />

      <div className={styles.container}>
        <section className={styles.header}>
          <h1 className={styles.title}>Support & Help</h1>
          <p className={styles.subtitle}>
            Have a question or need assistance? We&apos;re here to help you get the most out of papercrate.
          </p>
        </section>

        <section className={styles.contactHero}>
          <div className={styles.contactHeroContent}>
            <div className={styles.contactHeroIcon}>
              <HelpCircle size={32} />
            </div>
            <h2 className={styles.contactHeroTitle}>Get Help & Support</h2>
            <p className={styles.contactHeroText}>
              Need to ask a question or request support? Contact us directly and we&apos;ll respond within 24-48
              hours.
            </p>

            <a
              href="mailto:joseph.tsao@papercrate.app?subject=papercrate%20Support%20Request"
              className={styles.contactButton}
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
                <Tag size={16} />
                <span>Response within 24-48 hours</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.faqSection}>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
          <p className={styles.faqSubtitle}>
            Find quick answers to common questions below, or contact us for personalized help.
          </p>

          <div className={styles.faqList}>
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className={`${styles.faqItem} ${openFaq === index ? styles.open : ""}`}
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

        <section className={styles.contactCta}>
          <h2 className={styles.sectionTitle}>Didn&apos;t find your answer?</h2>
          <p className={styles.contactText}>
            We&apos;re happy to help with any questions, issues, or feedback you have.
          </p>
          <a
            href="mailto:joseph.tsao@papercrate.app?subject=papercrate%20Support%20Request"
            className={styles.contactButtonSecondary}
          >
            <Send size={18} />
            <span>Send us a message</span>
          </a>
        </section>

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

        <section className={styles.contactHeroAlt}>
          <div className={styles.contactHeroContentAlt}>
            <div className={styles.contactHeroIconAlt}>
              <Search size={32} />
            </div>
            <h2 className={styles.contactHeroTitle}>Need something else?</h2>
            <p className={styles.contactHeroText}>
              We&apos;re here to help with onboarding, troubleshooting, or product questions.
            </p>

            <a
              href="mailto:joseph.tsao@papercrate.app?subject=papercrate%20Support%20Request"
              className={styles.contactButton}
            >
              <Mail size={20} />
              <span>Email support</span>
            </a>
            <p className={styles.contactEmail}>joseph.tsao@papercrate.app</p>

            <div className={styles.contactFeatures}>
              <div className={styles.contactFeature}>
                <MessageCircle size={16} />
                <span>General questions</span>
              </div>
              <div className={styles.contactFeature}>
                <Camera size={16} />
                <span>Scanning help</span>
              </div>
              <div className={styles.contactFeature}>
                <Sparkles size={16} />
                <span>AI/feature guidance</span>
              </div>
              <div className={styles.contactFeature}>
                <Cloud size={16} />
                <span>iCloud sync questions</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

