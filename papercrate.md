# papercrate - Complete Project Documentation

_Last Updated: 1 Dec 2025 (App Store Ready - Full Review Complete)_
_Single Source of Truth for AI-Assisted Development_

This is the **master documentation file** for papercrate. It consolidates all project information into one comprehensive document optimized for AI context understanding.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Architecture](#2-architecture)
3. [Feature Status](#3-feature-status)
4. [Technical Implementation](#4-technical-implementation)
5. [Document Intelligence (AI)](#5-document-intelligence-ai)
6. [Known Issues & Warnings](#6-known-issues--warnings)
7. [Roadmap & Future Work](#7-roadmap--future-work)
8. [Implementation Plan (Next Steps)](#8-implementation-plan-next-steps)
9. [Development Guidelines](#9-development-guidelines)
10. [Quick Reference](#10-quick-reference)
11. [Localization & Internationalization](#11-localization--internationalization)
12. [NLP Search](#12-nlp-search)

---

## 1. Project Overview

### Vision
papercrate helps users capture and organize document evidence (PDFs, scanned documents, photos) with intelligent features powered by Apple Intelligence.

### Success Criteria
- ✅ Reliable document capture (camera, photos, files)
- ✅ Offline-first with iCloud sync when available
- ✅ Modern SwiftUI + SwiftData architecture
- ✅ Apple Intelligence integration for smart processing
- ✅ Apple Human Interface Guidelines compliance

### Target Platform
- **Minimum iOS**: 26.1
- **Apple Intelligence**: Optional (graceful fallback)
- **Devices**: iPhone 15 Pro+, iPad Pro M1+, iPad Air M1+ (for AI)

---

## 2. Architecture

### File Structure
```
papercrate/Sources/
├── App/
│   ├── PapercrateApp.swift          # App entry, StateObjects
│   └── RootTabView.swift            # Tab container + sync banner
├── Features/
│   ├── Categories/
│   │   ├── FoldersListView.swift        # Renamed from CategoriesListView
│   │   └── FolderDetailView.swift       # Renamed from CategoryDetailView
│   ├── Documents/
│   │   ├── AIProcessingView.swift         # AI processing sheet
│   │   ├── DocumentCaptureFlowView.swift  # Metadata entry after scan
│   │   ├── DocumentDetailView.swift       # View/edit document
│   │   ├── DocumentScannerView.swift      # VisionKit wrapper
│   │   ├── DocumentsListView.swift        # Document list with filters
│   │   └── QuickLookPreview.swift         # PDF preview
│   ├── Home/
│   │   └── HomeDashboardView.swift        # Dashboard + FAB + AI
│   ├── Search/
    │   │   ├── DocumentSearchView.swift       # Basic keyword search UI
    │   │   ├── ConversationalSearchView.swift # Chat-style AI search
    │   │   ├── ChatMessageBubble.swift        # Message bubble component
    │   │   ├── ReferencedDocumentsRow.swift   # Document cards row
    │   │   └── SearchResultCard.swift         # Search result display
    │   └── Settings/
    │       ├── SettingsView.swift             # App settings + AI status
    │       └── LanguagePickerView.swift       # Language selection
└── Shared/
    ├── Components/
    │   ├── AIStatusBadge.swift            # AI indicator
    │   ├── DocumentTypePicker.swift       # Type selection chips
    │   ├── ExtractedFieldsSection.swift   # AI-extracted fields
    │   ├── SmartTitleField.swift          # AI-suggested title
    │   ├── FloatingActionButton.swift
    │   ├── FloatingActionMenu.swift
    │   └── SyncStatusBanner.swift
    ├── Models/
    │   ├── AppLanguage.swift              # Language enum + manager
    │   ├── DocumentMetadataDraft.swift    # Temp metadata struct
    │   ├── DocumentModels.swift           # SwiftData models
    │   ├── DocumentType.swift             # Document type enum
    │   ├── DocumentTypeFieldConfig.swift  # Field visibility config
    │   └── SearchModels.swift             # Search filters, results
    ├── Services/
    │   ├── DocumentClassifierService.swift  # Keyword classification
    │   ├── DocumentFieldExtractor.swift     # Regex field extraction
    │   ├── DocumentFileCacheManager.swift   # Temp file caching
    │   ├── DocumentImportCoordinator.swift  # Import orchestration
    │   ├── DocumentIntelligenceService.swift # AI pipeline
    │   ├── DocumentOCRService.swift         # Vision OCR
    │   ├── DocumentSearchService.swift      # Full-text search
    │   ├── DocumentStorageService.swift     # PDF creation, I/O
    │   ├── DocumentThumbnailService.swift   # QL thumbnails
    │   ├── SearchQueryTranslator.swift       # Cross-language query translation
    │   ├── PersistenceController.swift      # SwiftData + CloudKit
    │   └── SearchQueryTranslator.swift      # Cross-language search
    ├── Utilities/
    │   ├── AppearancePreference.swift
    │   └── CurrencyFormatterCache.swift
    └── ViewModels/                        # Reserved for future
```

### Data Flow
```
User Action → HomeDashboardView
                    ↓
            VisionKit Scanner (DocumentScannerView)
                    ↓
            AI Processing (DocumentIntelligenceService)
                    ↓
            Metadata Entry (DocumentCaptureFlowView)
                    ↓
            Save (DocumentStorageService → SwiftData)
                    ↓
            CloudKit Sync (automatic)
```

### Data Models

**Document** (SwiftData @Model):
```swift
@Model
final class Document {
    // Core fields
    var id: UUID
    var title: String
    var purchaseDate: Date
    var purpose: String
    var totalAmount: Decimal
    var currencyCode: String
    var createdAt: Date          // When document was added to app
    var updatedAt: Date
    var folder: DocumentFolder?
    var files: [DocumentFile]?
    var lineItems: [DocumentLineItem]?
    
    // AI-Extracted Fields
    var extractedText: String?      // Full OCR text
    var documentType: String?       // "receipt", "invoice", etc.
    var vendorName: String?         // Detected vendor
    var referenceNumber: String?    // Invoice #, confirmation #
    var summary: String?            // AI-generated summary
    
    // Contact Info (Business Cards)
    var contactName: String?
    var contactJobTitle: String?
    var contactCompany: String?
    var contactEmail: String?
    var contactPhone: String?
    var contactWebsite: String?
    
    // AI Processing Metadata
    var aiProcessingStatus: String? // "pending", "completed", "failed"
    var aiConfidenceScore: Double?  // 0.0 - 1.0
    var aiProcessedAt: Date?        // When AI processed
}
```

**DocumentType** (enum):
```swift
enum DocumentType: String, Codable, CaseIterable {
    case receipt, invoice, ticket, insurance, medical
    case legal, identification, correspondence, promotional
    case businessCard, other
}
```

---

## 3. Feature Status

### ✅ Implemented & Working

| Feature | Implementation | Notes |
|---------|---------------|-------|
| Document Scanning | VisionKit via UIViewControllerRepresentable | Uses .sheet() presentation |
| PDF Creation | PDFKit | Images converted to PDF |
| File Import | .fileImporter | PDF and images with AI |
| Photo Import | PhotosPicker | Multiple selection with AI |
| Document List | SwiftUI List | With type filter bar |
| Document Detail | NavigationStack | With thumbnail preview |
| PDF Preview | QLPreviewController | Via QuickLook |
| Share | ShareLink | With temp file caching |
| Folders | SwiftData | CRUD operations (renamed from Categories) |
| CloudKit Sync | SwiftData auto | Private database |
| Haptic Feedback | UIFeedbackGenerator | On scan/save |
| AI OCR | Vision Framework | VNRecognizeTextRequest |
| AI Classification | Keywords + Foundation Models | AI-first with fallback |
| AI Field Extraction | Foundation Models + Regex | AI-first JSON extraction |
| AI Line Items | Foundation Models | Comprehensive extraction |
| AI Summary | Foundation Models | With fallback |
| Document Thumbnails | QLThumbnailGenerator | Cached |
| Type Filtering | Horizontal chips | In list view |
| Content Search | extractedText + vendorName | Full-text search |
| Adaptive UI | DocumentTypeFieldConfig | Fields per document type |
| Business Card Support | Contact fields + extraction | Tappable links |
| Re-Analyze Feature | PDF image extraction | Toolbar menu option |
| Metadata Display | createdAt, updatedAt | Read-only section |

### ✅ Issues Resolved (1 Dec 2025)

| Issue | Status | Resolution |
|-------|--------|------------|
| Line items not extracting | ✅ FIXED | AI-first extraction with comprehensive JSON prompt |
| Created date not shown | ✅ FIXED | Added Metadata section to DocumentDetailView |
| No re-analyze button | ✅ FIXED | Added toolbar menu with re-analyze option |
| File/Photo import skips AI | ✅ FIXED | All imports now route through AI processing |
| PDF import from Files fails on save | ✅ FIXED | Added PDF detection to use imported PDF directly instead of re-encoding |
| FAB visible on Document Detail | ✅ FIXED | FAB now hides when navigating to detail view using NavigationPath |
| Documents List too complex | ✅ FIXED | Simplified to Apple's standard List pattern (icon + title + date) |
| Dashboard cards not tappable | ✅ FIXED | Cards now navigate to respective tabs |
| Categories naming confusion | ✅ FIXED | Renamed to "Folders" including model class (DocumentCategory → DocumentFolder) |

### 📋 Planned Features

| Feature | Status | Priority | Notes |
|---------|--------|----------|-------|
| Improve AI line item extraction | Planning | P4 | More explicit prompt, handle quantity vs total price confusion |
| "Ask Crate" NL search | Planning | P5 | Natural language queries across documents |
| Add to Contacts | Planning | P6 | For business cards |
| Export reports | Planning | P7 | CSV, PDF summary |
| Expiration reminders | Planning | P8 | Insurance, IDs |

---

## 4. Technical Implementation

### VisionKit Scanner Pattern
```swift
struct DocumentScannerView: UIViewControllerRepresentable {
    @Environment(\.presentationMode) var presentationMode
    var onScanComplete: ([UIImage]) -> Void
    
    func makeCoordinator() -> Coordinator {
        Coordinator(self)
    }
    
    class Coordinator: NSObject, VNDocumentCameraViewControllerDelegate {
        var parent: DocumentScannerView
        
        func documentCameraViewController(_ controller: VNDocumentCameraViewController,
                                          didFinishWith scan: VNDocumentCameraScan) {
            var images: [UIImage] = []
            for i in 0..<scan.pageCount {
                images.append(scan.imageOfPage(at: i))
            }
            parent.onScanComplete(images)
            parent.presentationMode.wrappedValue.dismiss()
        }
    }
}
```

### AI Availability Check
```swift
// Runtime check - NOT iOS version check
var isAIAvailable: Bool {
    SystemLanguageModel.default.isAvailable
}

// Usage pattern
if isAIAvailable {
    // Use Foundation Models
    let session = LanguageModelSession()
    let response = try await session.respond(to: prompt)
} else {
    // Fallback to OCR + regex
}
```

### Currency Formatter Cache
```swift
enum CurrencyFormatterCache {
    private static var cache: [String: NumberFormatter] = [:]
    private static let lock = NSLock()
    
    static func formatter(for currencyCode: String) -> NumberFormatter {
        lock.lock()
        defer { lock.unlock() }
        if let cached = cache[currencyCode] { return cached }
        let formatter = NumberFormatter()
        formatter.numberStyle = .currency
        formatter.currencyCode = currencyCode
        cache[currencyCode] = formatter
        return formatter
    }
}
```

### Temp File Caching (for ShareLink)
```swift
// Uses tmp directory for app sandbox compatibility
let tempBase = FileManager.default.temporaryDirectory
let exports = tempBase.appendingPathComponent("DocumentExports", isDirectory: true)
```

---

## 5. Document Intelligence (AI)

### Processing Pipeline
```
Image → OCR (Vision) → Classification → Field Extraction → AI Enhancement → Result
         ↓                    ↓                  ↓                ↓
    extractedText        documentType       dates/amounts    suggestedTitle
                                            vendorName        summary
                                            lineItems         contactInfo
```

### Services

**DocumentOCRService** (Vision Framework):
- Uses `VNRecognizeTextRequest` with `.accurate` level
- Language correction enabled
- Returns text, confidence, line count

**DocumentClassifierService** (Keywords):
- Keyword matching per document type
- Confidence scoring based on match count
- Works without AI

**DocumentFieldExtractor** (Regex):
- Date patterns: DD/MM/YYYY, MM/DD/YYYY, ISO, text months
- Amount patterns: $XX.XX, Total: XX.XX
- Reference patterns: Order #, Invoice #
- Vendor extraction: First reasonable line
- Line item extraction: ⚠️ BUG - pattern too strict
- Contact info extraction: Email, phone, name, company, job title

**DocumentIntelligenceService** (Orchestrator):
- Combines all services
- Checks AI availability at runtime
- Falls back gracefully when AI unavailable
- Tracks processing state for UI

### AI Enhancement (When Available)
```swift
let prompt = """
Analyze this \(type) and provide:
1. The exact vendor/business name
2. A short, descriptive title
3. A brief 1-sentence summary

Document text:
\(text.prefix(1500))
"""
let response = try await session.respond(to: prompt)
```

### Device Support

| Device | Apple Intelligence | Behavior |
|--------|-------------------|----------|
| iPhone 16 Pro | ✅ | Full AI features |
| iPhone 15 Pro | ✅ | Full AI features |
| iPhone 15 | ❌ | OCR + regex fallback |
| iPhone 14 | ❌ | OCR + regex fallback |
| iPad Pro M1+ | ✅ | Full AI features |
| Simulator | ❌ | OCR + regex fallback |

### Multilingual Support

**Implemented: 1 Dec 2025**

papercrate supports scanning and processing documents in multiple languages, including CJK (Chinese, Japanese, Korean).

#### OCR Language Support
- **Automatic detection**: Vision framework automatically detects document language
- **Supported languages**: English, Chinese (Simplified/Traditional), Japanese, Korean, French, German, Spanish, Italian, Portuguese, and more
- **No configuration needed**: Works automatically for any supported language

```swift
// DocumentOCRService.swift
request.automaticallyDetectsLanguage = true
request.recognitionLanguages = request.supportedRecognitionLanguages()
```

#### Document Model
```swift
// Document stores detected language
var sourceLanguage: String?  // BCP 47 code: "en", "zh-Hans", "ja", "ko", etc.
```

#### AI Processing (Multilingual)
- **Original text preserved**: Vendor names, item descriptions, and contact info kept in original language
- **Summary in user's language**: AI generates summary in user's preferred locale
- **Currency support**: Recognizes currency symbols from all regions (¥, ￥, ₩, ฿, ₹, etc.)

```swift
// AI prompt includes language hints
let userLanguageCode = Locale.current.language.languageCode?.identifier ?? "en"
let prompt = """
Document language: \(detectedLanguage ?? "auto-detect")
User's preferred language: \(userLanguageCode)
...
"""
```

#### Search Support (CJK)
- **Character-based tokenization**: CJK text doesn't use spaces, so search uses substring matching
- **Unicode normalization**: NFC normalization ensures consistent character matching
- **Mixed language support**: Can search in both Latin and CJK scripts

```swift
// DocumentSearchService.swift
// CJK character detection for proper tokenization
private static let cjkCharacterSet: CharacterSet = {
    // CJK Unified Ideographs, Hiragana, Katakana, Hangul
}()
```

### Cross-Language Search

**Implemented: 1 Dec 2025**

Search queries are automatically expanded to enable finding documents across languages and morphological variations.

#### Query Expansion Features

1. **Morphological Variations (All Devices)**
   - Uses `NLTagger` with `.lemma` scheme for word base forms
   - Adds singular/plural variations (e.g., "onions" → "onion", "onions")
   - Handles irregular plurals (e.g., "berries" → "berry")
   - **Stopword filtering**: Skips function words (when, where, what, how, I, my, the, etc.)

2. **Cross-Language Translation**
   - Example: Searching "我什么时候买葱" (Chinese) extracts "onion, green onion, scallion"
   - Tier 1: Basic dictionary for common CJK terms
   - Tier 2: AI-powered **key term extraction** (not full sentence translation)

#### Tiered Approach

| Tier | Devices | Method | Capability |
|------|---------|--------|------------|
| Tier 1 | All iOS 26+ | NLTagger lemma + basic dictionary | Morphological + common translations |
| Tier 2 | Apple Intelligence | Foundation Models | AI extracts key search terms from non-English queries |

#### Simple Translation Approach (AI)

For non-English queries, the AI performs **simple translation to English** (not extraction). We then apply our proven English stopword filtering pipeline. This is more reliable because:
- Translation is a simpler task than semantic extraction
- Our English pipeline (stopwords + morphological) is proven to work
- Works for ANY language the AI can translate

**Example Flow:**
```
Query: "我什么时候买葱" (Chinese)
  ↓
AI translates: "When did I buy onions"
  ↓
Stopword filter: removes "when", "did", "I", "buy"
  ↓
Remaining: ["onions"]
  ↓
Morphological: ["onions", "onion"]
  ↓
Search finds: "Spring Onion" in foodpanda receipt ✅
```

#### Implementation Files
- `SearchQueryTranslator.swift` - Query translation and morphological expansion
- `DocumentSearchService.swift` - Integrates translation into search

#### How It Works
```swift
// SearchQueryTranslator.swift
@MainActor
final class SearchQueryTranslator {
    static let shared = SearchQueryTranslator()
    
    // Stopwords filtered AFTER translation
    private static let stopwords: Set<String> = [
        "when", "where", "what", "which", "who", "how", "why",
        "did", "do", "does", "was", "were", "is", "are", "am",
        "will", "would", "can", "could", "should", ...
    ]
    
    /// Translates non-English to English, then filters stopwords
    private func translateWithAI(_ query: String) async -> [String]? {
        // Simple translation prompt
        let prompt = "Translate the following text to English. Return ONLY the English translation."
        let translation = await session.respond(to: prompt)
        
        // Apply stopword filtering to the English translation
        let words = translation.lowercased()
            .components(separatedBy: CharacterSet.alphanumerics.inverted)
            .filter { !Self.stopwords.contains($0) }
        
        return words
    }
}
```

#### Common Translations (Tier 1)
Built-in dictionary for common search terms:
- Animals: 狗→dog, 猫→cat, 개→dog, 고양이→cat
- Documents: 收据→receipt, 发票→invoice, 名片→business card
- Items: 苹果→apple, 咖啡→coffee, 牛奶→milk

### Language Settings (In-App)

**Implemented: 1 Dec 2025**

Users can select their preferred language for AI-generated content in Settings.

#### Supported Languages (Apple Intelligence)
All languages supported by Apple Intelligence:
- 🌐 System Default (follows device settings)
- 🇺🇸 English
- 🇨🇳 Chinese (Simplified)
- 🇹🇼 Chinese (Traditional)
- 🇫🇷 French
- 🇩🇪 German
- 🇮🇹 Italian
- 🇯🇵 Japanese
- 🇰🇷 Korean
- 🇧🇷 Portuguese (Brazil)
- 🇪🇸 Spanish
- 🇻🇳 Vietnamese

#### Implementation Files
- `AppLanguage.swift` - Language enum and LanguageManager
- `LanguagePickerView.swift` - Language selection UI
- `SettingsView.swift` - Language section in settings

#### How It Works
```swift
// AppLanguage.swift
enum AppLanguage: String, CaseIterable, Identifiable {
    case system = "system"
    case english = "en"
    case chineseSimplified = "zh-Hans"
    // ... other languages
}

// LanguageManager - Singleton for language preference
@MainActor
final class LanguageManager: ObservableObject {
    static let shared = LanguageManager()
    @Published var selectedLanguage: AppLanguage
    var effectiveLanguage: AppLanguage { ... }
}

// DocumentIntelligenceService uses the selected language
let effectiveLanguage = LanguageManager.shared.effectiveLanguage
let userLanguageCode = effectiveLanguage.rawValue
```

#### User Experience
1. User opens Settings > Language
2. Selects preferred language from list
3. AI summaries and generated content use selected language
4. Document original text is always preserved

#### Future Enhancements
- **UI Localization**: Add String Catalog (`.xcstrings`) for full UI translation
- **NLP Search**: Natural language queries in user's native language (requires Apple Intelligence)

---

## 6. Known Issues & Warnings

### Expected Warnings (Apple Framework Bugs - IGNORE)

| Warning | Source | Action |
|---------|--------|--------|
| `(Fig) signalled err=-12710` | VisionKit camera | Ignore |
| `Unable to simultaneously satisfy constraints` | VisionKit nav bar | Ignore |
| `FigCaptureSourceRemote err=-17281` | Camera pipeline | Ignore |
| `Gesture: System gesture gate timed out` | System | Ignore |
| `numANECores: Unknown aneSubType` | Neural Engine | Ignore |
| `UIColor created with component values far outside` | VisionKit | Ignore |
| `Failed to locate container app bundle record` | LaunchServices | Ignore |
| `LaunchServices: store (null) or url (null)` | LaunchServices | Ignore |
| `Could not update done button menu` | QuickLook | Ignore |
| `CHHapticEngine...Server timeout` | Core Haptics | Ignore |
| `RTIInputSystemClient...valid sessionID` | Keyboard | Ignore |
| `Reporter disconnected` | System | Ignore |

**These are all Apple framework bugs and do NOT affect app functionality.**

### Success Indicators (What to Look For)
```
Configured ModelContainer for CloudKit private DB (iCloud.papercrate).
CloudKit sync enabled.
Presenting VisionKit scanner via fullScreenCover.
VisionKit returned N page(s) from Home flow.
Starting OCR...
OCR completed: N lines, Xms
Classified as: receipt
Extracted: vendor=XXX, dates=N, amounts=N
Using Apple Intelligence... (if available)
AI enhancement complete
Processing complete in Xms (AI: true/false), lineItems: N, hasContactInfo: true/false
Saving scanned document with N page(s).
Scanned document saved successfully.
Thumbnail generated successfully
```

---

## 7. Roadmap & Future Work

### Completed Phases

| Phase | Feature | Status |
|-------|---------|--------|
| Phase 1 | Adaptive UI per document type | ✅ Complete |
| Phase 2 | Line Items model + UI | ✅ Complete |
| Phase 3 | Business Card support | ✅ Complete |
| Phase 4 | AI-First Architecture | ✅ Complete (1 Dec 2025) |
| Phase 5 | Re-Analyze Feature | ✅ Complete (1 Dec 2025) |
| Phase 6 | AI for All Import Methods | ✅ Complete (1 Dec 2025) |

### Next Phases (Priority Order)

#### Phase 4: AI-First Architecture (RECOMMENDED APPROACH)
**Goal:** Make AI the primary extraction method, solving line items and enabling consistent processing across all import methods.

#### Step 4.1: Enhance AI Extraction Prompt
**File:** `DocumentIntelligenceService.swift`
**Change:** Replace simple 3-line prompt with comprehensive JSON extraction prompt

```swift
private func extractWithAI(text: String) async throws -> ProcessingResult {
    let session = LanguageModelSession()
    
    let prompt = """
    Analyze this document and extract ALL information. Return ONLY valid JSON:

    {
      "documentType": "receipt|invoice|ticket|insurance|medical|legal|id|letter|promo|businesscard|other",
      "vendor": "exact business name or null",
      "date": "YYYY-MM-DD or null",
      "totalAmount": number or null,
      "currency": "USD|SGD|EUR|GBP or null",
      "referenceNumber": "string or null",
      "summary": "1-2 sentence summary",
      "lineItems": [
        {"description": "item", "quantity": 1, "unitPrice": 0.00, "totalPrice": 0.00}
      ],
      "contactInfo": {
        "name": "string or null",
        "jobTitle": "string or null",
        "company": "string or null",
        "email": "string or null",
        "phone": "string or null",
        "website": "string or null"
      }
    }

    Document:
    \(text.prefix(3000))
    """
    
    let response = try await session.respond(to: prompt)
    return try parseAIResponse(response.content)
}
```

#### Step 4.2: Add JSON Response Parsing
**File:** `DocumentIntelligenceService.swift`
**Add:** Codable structs and parsing logic

```swift
private struct AIExtractionResponse: Codable {
    let documentType: String?
    let vendor: String?
    let date: String?
    let totalAmount: Double?
    let currency: String?
    let referenceNumber: String?
    let summary: String?
    let lineItems: [AILineItem]?
    let contactInfo: AIContactInfo?
}

private struct AILineItem: Codable {
    let description: String
    let quantity: Int?
    let unitPrice: Double?
    let totalPrice: Double?
}

private struct AIContactInfo: Codable {
    let name: String?
    let jobTitle: String?
    let company: String?
    let email: String?
    let phone: String?
    let website: String?
}

private func parseAIResponse(_ content: String) throws -> ProcessingResult {
    // Extract JSON from response (handle potential markdown code blocks)
    let jsonString = content
        .replacingOccurrences(of: "```json", with: "")
        .replacingOccurrences(of: "```", with: "")
        .trimmingCharacters(in: .whitespacesAndNewlines)
    
    guard let data = jsonString.data(using: .utf8) else {
        throw AIExtractionError.invalidResponse
    }
    
    let decoded = try JSONDecoder().decode(AIExtractionResponse.self, from: data)
    return convertToProcessingResult(decoded)
}
```

#### Step 4.3: Restructure Processing Flow
**File:** `DocumentIntelligenceService.swift`
**Change:** AI-first with regex fallback

```swift
func process(image: UIImage) async throws -> ProcessingResult {
    // Step 1: OCR (always)
    let ocrResult = try await ocrService.extractText(from: image)
    
    // Step 2: AI extraction (primary)
    if isAIAvailable {
        do {
            return try await extractWithAI(text: ocrResult.text)
        } catch {
            logger.warning("AI extraction failed: \(error), using regex fallback")
        }
    }
    
    // Step 3: Regex extraction (fallback)
    return extractWithRegex(text: ocrResult.text, ocrResult: ocrResult)
}
```

#### Step 4.4: Add Created Date Display
**Files:** `DocumentCaptureFlowView.swift`, `DocumentDetailView.swift`
**Change:** Add read-only "Added on" field

### Phase 5: Add Re-Analyze Feature
**Goal:** Allow users to re-run AI analysis on existing documents.

#### Step 5.1: Add PDF Image Extraction
**File:** `DocumentStorageService.swift` or new `PDFImageExtractor.swift`

```swift
import PDFKit

func extractFirstPageImage(from pdfData: Data, size: CGSize = CGSize(width: 1024, height: 1024)) -> UIImage? {
    guard let document = PDFDocument(data: pdfData),
          let page = document.page(at: 0) else { return nil }
    
    let bounds = page.bounds(for: .mediaBox)
    let scale = min(size.width / bounds.width, size.height / bounds.height)
    let scaledSize = CGSize(width: bounds.width * scale, height: bounds.height * scale)
    
    return page.thumbnail(of: scaledSize, for: .mediaBox)
}
```

#### Step 5.2: Add Re-Analyze Button to Detail View
**File:** `DocumentDetailView.swift`

```swift
ToolbarItem(placement: .primaryAction) {
    Menu {
        Button {
            Task { await reanalyzeDocument() }
        } label: {
            Label("Re-analyze with AI", systemImage: "arrow.clockwise.circle")
        }
        .disabled(!intelligenceService.isAIAvailable)
    } label: {
        Image(systemName: "ellipsis.circle")
    }
}

private func reanalyzeDocument() async {
    guard let file = document.files?.first else { return }
    guard let image = extractFirstPageImage(from: file.dataBlob) else { return }
    
    isReanalyzing = true
    defer { isReanalyzing = false }
    
    do {
        let result = try await intelligenceService.process(image: image)
        updateDocumentWithResult(result)
        try modelContext.save()
    } catch {
        operationError = error.localizedDescription
    }
}
```

### Phase 6: AI for All Import Methods
**Goal:** Enable AI processing for file and photo imports.

1. **Photo Import AI Processing**
   - Location: `HomeDashboardView.swift` lines 151-173
   - Current: `storageService.importImages()` directly
   - Change: Route through AI processing like camera scan

2. **File Import AI Processing**
   - Location: `HomeDashboardView.swift` lines 315-329
   - For images: Convert to UIImage, process with AI
   - For PDFs: Extract first page image, process with AI
   - Research: `PDFDocument`, `PDFPage.thumbnail(of:for:)`

### Phase 7: "Ask Crate" Natural Language Search
**Goal:** Allow users to query documents using natural language.

**Example Queries:**
- "When did I last visit Barkway vet?"
- "When did I last buy nexgard?"
- "When did I meet Mushi Luke?"
- "What is my seat number for the F1 race?"
- "Show me all receipts from last month"
- "How much did I spend at grocery stores?"

**Technical Approach:**
1. **Query Understanding** (Foundation Models)
   - Parse user query into structured intent
   - Identify entity types: vendor, item, person, event, date range

2. **Search Implementation**
   - Full-text search on `extractedText`
   - Structured search on `vendorName`, `contactName`, `lineItems.itemDescription`
   - Date range filtering
   - Document type filtering

3. **Response Generation** (Foundation Models)
   - Format search results into natural language response
   - Highlight relevant excerpts

4. **UI/UX** (Apple HIG)
   - Search bar with natural language hint
   - Siri Shortcuts integration
   - Spotlight integration for system-wide search

### Future Considerations
- Export reports (CSV, PDF summary)
- Document expiration reminders (insurance, IDs)
- Improved accessibility (VoiceOver, Dynamic Type)
- Multi-page document handling improvements
- Receipt warranty tracking
- Add to Contacts (business cards)

---

## 8. Implementation Plan (Next Steps)

### Major Research Findings (1 Dec 2025 - AI-First Architecture)

#### Your Idea: Send All Text to On-Device AI Model

**VERDICT: YES, THIS IS THE CORRECT APPROACH**

Based on research of the codebase and Apple's Foundation Models framework, your intuition is correct. The current architecture has a fundamental design issue:

**Current Flow (Problematic):**
```
Image → OCR → Regex Extraction → AI Enhancement (optional)
                    ↓
            Regex fails on complex formats
```

**Proposed Flow (AI-First):**
```
Image → OCR → AI Extraction (comprehensive) → Fallback to Regex if AI unavailable
                    ↓
            AI handles all formats naturally
```

#### Why AI-First is Better

1. **Line Items Problem Solved**: The regex pattern `^(.+?)\s+\$?\s*(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)$` fails because:
   - Receipts have varying formats (columns, tabs, multiple prices per line)
   - International formats (S$, €, ¥, etc.)
   - Line items may have description AFTER price
   - Column-based layouts don't match "description then price" pattern
   
   **AI Solution**: Send the entire OCR text and ask the model to extract line items in a structured format. The on-device model understands context and can handle ANY receipt format.

2. **Unified Processing**: Instead of maintaining complex regex patterns for each field type, one AI prompt can extract:
   - Document type
   - Vendor name
   - Date
   - Total amount
   - Reference number
   - Summary
   - **ALL line items** (description, quantity, unit price, total)
   - Contact info (for business cards)

3. **Works for ALL Import Methods**: The same AI processing can be applied to:
   - Camera scans (current)
   - Photo imports (currently NO AI)
   - File imports - images (currently NO AI)
   - File imports - PDFs (need to extract image first)

#### Foundation Models Capabilities (Based on Current Implementation)

From `DocumentIntelligenceService.swift`, the current usage pattern:

```swift
import FoundationModels

// Check availability
var isAIAvailable: Bool {
    SystemLanguageModel.default.isAvailable
}

// Use the model
let session = LanguageModelSession()
let response = try await session.respond(to: prompt)
let content = response.content  // String response
```

**Key Insight**: The `LanguageModelSession.respond(to:)` method returns a string response. To get structured data, we need to:
1. Craft a prompt that requests JSON/structured output
2. Parse the response string into our data structures

**Proposed Enhanced Prompt for Comprehensive Extraction:**

```swift
let prompt = """
Analyze this document and extract ALL information in the following JSON format:

{
  "documentType": "receipt|invoice|ticket|insurance|medical|legal|id|letter|promo|businesscard|other",
  "vendor": "exact business/vendor name or null",
  "date": "YYYY-MM-DD format or null",
  "totalAmount": number or null,
  "currency": "USD|SGD|EUR|etc or null",
  "referenceNumber": "string or null",
  "summary": "1-2 sentence summary of what this document is",
  "lineItems": [
    {"description": "item name", "quantity": 1, "unitPrice": 0.00, "totalPrice": 0.00}
  ],
  "contactInfo": {
    "name": "string or null",
    "jobTitle": "string or null", 
    "company": "string or null",
    "email": "string or null",
    "phone": "string or null",
    "website": "string or null"
  }
}

Document text:
\(ocrText)

Respond with ONLY the JSON, no other text.
"""
```

#### Structured Output Parsing

Apple's Foundation Models framework supports structured output via the `@Generable` protocol (iOS 26+), which allows defining Swift types that the model can directly populate. However, based on the current implementation using `respond(to:)` with string parsing, we should:

**Option A: JSON String Parsing (Simpler, Current Pattern)**
```swift
let response = try await session.respond(to: prompt)
let jsonData = response.content.data(using: .utf8)!
let result = try JSONDecoder().decode(AIExtractionResult.self, from: jsonData)
```

**Option B: @Generable Protocol (Apple's Recommended Approach for iOS 26+)**
```swift
@Generable
struct DocumentExtraction {
    let documentType: String
    let vendor: String?
    let date: String?
    let totalAmount: Double?
    // ... etc
}

let result = try await session.respond(to: prompt, generating: DocumentExtraction.self)
```

**Recommendation**: Research the `@Generable` protocol further from Apple's official documentation before implementation. If available and stable, it's the cleaner approach. Otherwise, JSON string parsing is reliable.

#### Impact Analysis on Codebase

**Files to Modify:**

1. **`DocumentIntelligenceService.swift`** - Major changes:
   - Replace `enhanceWithAI()` with `extractWithAI()` that does comprehensive extraction
   - Parse JSON response into `ProcessingResult`
   - Make AI the PRIMARY extraction method, regex as FALLBACK

2. **`DocumentFieldExtractor.swift`** - Keep as fallback:
   - Rename to clarify it's for non-AI devices
   - Keep all regex logic for graceful degradation

3. **`HomeDashboardView.swift`** - Add AI to all import paths:
   - Photo import: Route through AI processing
   - File import (images): Route through AI processing  
   - File import (PDFs): Extract first page image, then AI processing

4. **`DocumentStorageService.swift`** - Add PDF image extraction:
   - New method: `extractFirstPageImage(from pdfData: Data) -> UIImage?`
   - Use `PDFDocument` and `PDFPage.thumbnail(of:for:)`

#### Graceful Degradation Strategy

```swift
func process(image: UIImage) async throws -> ProcessingResult {
    // Step 1: Always do OCR first
    let ocrResult = try await ocrService.extractText(from: image)
    
    // Step 2: Try AI-first extraction
    if isAIAvailable {
        do {
            return try await extractWithAI(text: ocrResult.text)
        } catch {
            logger.warning("AI extraction failed, falling back to regex")
        }
    }
    
    // Step 3: Fallback to regex extraction
    return extractWithRegex(text: ocrResult.text)
}
```

### Current State Assessment (1 Dec 2025 Review)

**✅ COMPLETED FEATURES:**
| Feature | Status | Files |
|---------|--------|-------|
| Document scanning (VisionKit) | ✅ Working | `DocumentScannerView.swift` |
| PDF creation from scans | ✅ Working | `DocumentStorageService.swift` |
| OCR text extraction | ✅ Working | `DocumentOCRService.swift` |
| Document classification | ✅ Working | `DocumentClassifierService.swift` |
| Field extraction (dates, amounts, refs) | ✅ Working | `DocumentFieldExtractor.swift` |
| Apple Intelligence integration | ✅ Working | `DocumentIntelligenceService.swift` |
| AI processing UI (sheet) | ✅ Working | `AIProcessingView.swift` |
| Metadata entry flow | ✅ Working | `DocumentCaptureFlowView.swift` |
| Document detail view | ✅ Working | `DocumentDetailView.swift` |
| Document thumbnails | ✅ Working | `DocumentThumbnailService.swift` |
| Summary generation | ✅ Working | AI + fallback |
| Type filtering | ✅ Working | `DocumentsListView.swift` |
| Full-text search | ✅ Working | extractedText + vendorName |
| CloudKit sync | ✅ Working | `PersistenceController.swift` |
| Business card support | ✅ Working | Contact fields + extraction |

**⚠️ BUGS/GAPS IDENTIFIED:**
| Issue | Location | Root Cause |
|-------|----------|------------|
| Line items: 0 extracted despite 9 amounts found | `DocumentFieldExtractor.extractLineItems()` | Regex requires line to END with price |
| Created date not displayed | `DocumentCaptureFlowView`, `DocumentDetailView` | No UI element for `createdAt` |
| No re-analyze option | `DocumentDetailView` | Need PDF→image extraction |
| File/Photo import skips AI | `HomeDashboardView` lines 151-173, 315-329 | Direct save, bypasses AI pipeline |

### Phase 4: Bug Fixes (Next)

#### Step 4.1: Fix Line Item Extraction
**File:** `DocumentFieldExtractor.swift`
**Problem:** Current pattern `^(.+?)\s+\$?\s*(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)$` is too strict.
**Solution:**
```swift
// Add multiple patterns for different receipt formats:
// 1. Description followed by price at end
// 2. Price in middle with description
// 3. Column-based (description | qty | price)
// 4. Handle various currency symbols (S$, €, £)
```

#### Step 4.2: Add Created Date Display
**Files:** `DocumentCaptureFlowView.swift`, `DocumentDetailView.swift`
**Change:**
- Add read-only "Added on" field showing `createdAt`
- Non-editable, for context only
- Position: In details section

#### Step 4.3: Add Re-Analyze Button
**File:** `DocumentDetailView.swift`
**Research Required:**
- Apple PDFKit documentation for image extraction
- `PDFPage.thumbnail(of:for:)` method
- Alternative: `CGPDFPage` with `UIGraphicsImageRenderer`

**Implementation:**
```swift
// 1. Extract first page image from PDF
func extractFirstPageImage(from pdfData: Data) -> UIImage? {
    guard let document = PDFDocument(data: pdfData),
          let page = document.page(at: 0) else { return nil }
    let bounds = page.bounds(for: .mediaBox)
    return page.thumbnail(of: bounds.size, for: .mediaBox)
}

// 2. Add toolbar button
ToolbarItem(placement: .primaryAction) {
    Button {
        reanalyzeDocument()
    } label: {
        Label("Re-analyze", systemImage: "arrow.clockwise.circle")
    }
}

// 3. Process with AI and update document
func reanalyzeDocument() async {
    guard let file = document.files?.first,
          let image = extractFirstPageImage(from: file.dataBlob) else { return }
    
    let result = try await intelligenceService.process(image: image)
    // Update document fields
    document.documentType = result.documentType.rawValue
    document.vendorName = result.vendorName
    // ... etc
}
```

### Phase 5: AI for All Imports

#### Step 5.1: Photo Import with AI
**File:** `HomeDashboardView.swift`
**Current Flow:** Photo → `storageService.importImages()` → Save
**New Flow:** Photo → `intelligenceService.process()` → `DocumentCaptureFlowView` → Save

#### Step 5.2: File Import with AI
**File:** `HomeDashboardView.swift`
**For Images:** Same as photo import
**For PDFs:** Extract first page → Process with AI → Show metadata form

### Debug Checkpoints

After each change, verify:
1. **Build:** `xcodebuild -scheme papercrate -destination 'generic/platform=iOS Simulator'` succeeds
2. **No new warnings:** Only expected Apple framework warnings
3. **Test on iPhone 16 Pro Max simulator**
4. **Existing features work:**
   - [ ] Camera scan completes
   - [ ] AI processing shows
   - [ ] Metadata form appears with data
   - [ ] Line items show (after fix)
   - [ ] Save creates document
   - [ ] Document appears in list
   - [ ] Detail view shows all fields
   - [ ] Share works
   - [ ] CloudKit syncs

### Testing Matrix

| Test Case | Expected Result |
|-----------|-----------------|
| Scan receipt | Type=Receipt, Amount shown, Vendor extracted, Line items shown |
| Scan invoice | Type=Invoice, Amount shown, Reference shown, Line items shown |
| Scan ticket | Type=Ticket, Date shown, Amount hidden |
| Scan insurance doc | Type=Insurance, Provider shown |
| Scan letter | Type=Correspondence, Sender shown |
| Scan business card | Type=Business Card, Contact info shown, Email/Phone tappable |
| Import photo | AI processing, metadata form shown |
| Import PDF | AI processing, metadata form shown |
| Re-analyze document | Document fields updated |
| No AI device | Fallback works, fields extracted |
| Cancel scan | Returns to home |
| Cancel AI processing | Returns to home |
| Edit metadata | Changes saved |
| Delete document | Document removed |

---

## 9. Development Guidelines

### Apple Documentation Compliance
- **Always** check Apple official documentation before implementing
- Use standard patterns (UIViewControllerRepresentable, @Observable)
- Follow Human Interface Guidelines for UI/UX
- Test on physical devices for AI features

### Key Apple Documentation References
- **PDFKit:** https://developer.apple.com/documentation/pdfkit
- **Foundation Models:** https://developer.apple.com/documentation/foundationmodels
- **VisionKit:** https://developer.apple.com/documentation/visionkit
- **Vision Framework:** https://developer.apple.com/documentation/vision
- **SwiftData:** https://developer.apple.com/documentation/swiftdata
- **Human Interface Guidelines:** https://developer.apple.com/design/human-interface-guidelines

### Code Style
- Use `os.Logger` for logging (not print)
- Use `actor` for thread-safe services
- Use `@Observable` for SwiftUI state
- Use `@Model` for SwiftData models
- Prefix AI-related code with clear comments

### Testing Checklist
Before committing:
- [ ] Build succeeds with no errors
- [ ] No new warnings (except known Apple bugs)
- [ ] Test on simulator (fallback behavior)
- [ ] Test on physical device (AI behavior)
- [ ] Verify CloudKit sync still works
- [ ] Check existing features still work

### Error Handling Pattern
```swift
do {
    let result = try await service.process(image)
    // Success path
} catch {
    logger.error("Processing failed: \(error.localizedDescription)")
    // Fallback path - NEVER crash
}
```

---

## 10. Quick Reference

### Key Files to Know

| Purpose | File |
|---------|------|
| App entry | `PapercrateApp.swift` |
| Main dashboard | `HomeDashboardView.swift` |
| Scanner | `DocumentScannerView.swift` |
| Metadata entry | `DocumentCaptureFlowView.swift` |
| AI orchestration | `DocumentIntelligenceService.swift` |
| Data models | `DocumentModels.swift` |
| PDF creation | `DocumentStorageService.swift` |
| CloudKit setup | `PersistenceController.swift` |
| Field extraction | `DocumentFieldExtractor.swift` |
| Type config | `DocumentTypeFieldConfig.swift` |

### Common Tasks

**Add new field to Document**:
1. Add property to `DocumentModels.swift`
2. Add to `DocumentMetadataDraft.swift`
3. Update `DocumentStorageService.importImages()`
4. Add UI in `DocumentCaptureFlowView.swift`
5. Add display in `DocumentDetailView.swift`

**Add new document type**:
1. Add case to `DocumentType.swift`
2. Add keywords to `classificationKeywords` in `DocumentType.swift`
3. Add icon mapping in `DocumentType.swift`
4. Add config in `DocumentTypeFieldConfig.swift`
5. Update filter chips in `DocumentsListView.swift` (if needed)

**Debug AI processing**:
1. Check `isAIAvailable` in logs
2. Look for "Using Apple Intelligence..." or fallback message
3. Check processing time and confidence
4. Verify `usedAI` flag in result
5. Check `lineItems` count and `hasContactInfo` in logs

### Build Commands
```bash
# Build for simulator
xcodebuild -scheme papercrate -destination 'generic/platform=iOS Simulator' build

# Build for specific device
xcodebuild -scheme papercrate -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max' build

# Run tests
xcodebuild test -scheme papercrate -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max'
```

---

## 11. Localization & Internationalization

### String Catalog (`.xcstrings`)
The app uses Xcode's String Catalog for full UI localization.

**File:** `papercrate/Localizable.xcstrings`

**Supported Languages:**
- English (en) - Base language
- Chinese Simplified (zh-Hans)
- Chinese Traditional (zh-Hant)
- French (fr)
- German (de)
- Italian (it)
- Japanese (ja)
- Korean (ko)
- Portuguese Brazil (pt-BR)
- Spanish (es)
- Vietnamese (vi)

### In-App Language Selection
Users can select their preferred language in Settings, independent of system settings.

**Implementation:**
```swift
// PapercrateApp.swift
RootTabView()
    .environment(\.locale, appLocale) // Applies selected language to all Text views
```

**Key Files:**
- `AppLanguage.swift` - Language enum and LanguageManager
- `SettingsView.swift` - Language selection UI
- `LanguagePickerView.swift` - Language picker

### Architecture: Backend vs UI Language

| Component | Language | Reason |
|-----------|----------|--------|
| OCR | Original document | Preserve source |
| Field parsing | English patterns | Consistent parsing |
| AI prompts | English | Best AI performance |
| Document data | Original | Data integrity |
| **UI Labels** | **User's selected** | **UX personalization** |
| AI summaries | User's selected | Personalization |

---

## 12. Search

### Overview
Papercrate offers two search modes:
- **Basic Search**: Traditional keyword search (all iOS 26+ devices)
- **AI Assistant**: Chat-style conversational search (Apple Intelligence required)

### Search Modes (Settings > Search)

| Mode | Behavior | AI Required | Description |
|------|----------|-------------|-------------|
| **Basic Search** | Auto-search as you type | No | Traditional keyword search with debounced results |
| **AI Assistant** | Chat-style interaction | Yes | Natural language questions, context awareness |

### Key Files
- `DocumentSearchView.swift` - Basic keyword search UI
- `ConversationalSearchView.swift` - Chat-style AI search
- `ConversationalAIService.swift` - AI conversation management (search-first architecture)
- `ConversationModels.swift` - Chat data structures
- `SearchMode.swift` - Search mode enum and manager
- `DocumentSearchService.swift` - Full-text search with cross-language support
- `SearchQueryTranslator.swift` - Query translation for cross-language search

### Basic Search
- Results appear as you type (300ms debounce)
- Filter chips for document type, date, amount
- Cross-language query translation (via Apple Intelligence when available)
- Full-text search across title, vendor, summary, OCR text

### AI Assistant (Apple Intelligence Required)
- **Chat-style interface** - message bubbles for user/AI
- **Context awareness** - remembers previous messages for follow-up questions
- **Document references** - horizontal scroll of referenced documents
- **Natural responses** - AI generates human-readable answers
- **Search-first architecture** - searches documents FIRST, then AI responds based on actual results

**Architecture (Search-First Approach):**
1. Extract search terms directly from user's question using NaturalLanguage framework
2. Search documents with those terms
3. Pass actual search results to AI
4. AI generates response based on real documents (prevents hallucination)

Example conversation:
```
User: "When did I buy onions?"
AI: "You bought onions on November 13 from Cold Storage for $4.00."
    [Document cards shown]

User: "How much did I spend there in total?"
AI: "You spent $45.50 at Cold Storage that day."
```

### Graceful Fallback
- **Basic Search works on ALL iOS 26+ devices**
- **AI Assistant requires Apple Intelligence**
- Mode picker only shows available options for device
- If AI unavailable, user sees only Basic Search option

### Keyboard Dismissal
- Tap anywhere in chat area to dismiss keyboard
- "Done" button in keyboard toolbar
- Keyboard auto-dismisses after sending message

---

## Document History

| Date | Changes |
|------|---------|
| 1 Dec 2025 | **Cross-Language Search Fix:** (1) Simplified AI prompt to direct translation (more reliable than extraction), (2) Apply stopword filtering AFTER translation using our proven English pipeline, (3) Works for any language AI can translate. Example: "我什么时候买葱" → AI translates to "When did I buy onions" → stopword filter → ["onions"] → morphological → ["onions", "onion"]. |
| 1 Dec 2025 | **Search Improvements:** (1) Added morphological expansion using NLTagger lemma (singular/plural), (2) Fixed document type detection to use word boundaries (prevent "did" matching "id"), (3) Fixed chat bubble text overflow with maxWidth constraint, (4) Removed keyboard toolbar overlap, (5) Strengthened AI prompt to prevent out-of-context responses. |
| 1 Dec 2025 | **Search Simplification:** (1) Removed Smart Search mode - now only Basic + AI Assistant, (2) Fixed ConversationalAIService with search-first architecture (search documents first, then AI responds), (3) Added keyboard dismissal (tap to dismiss + toolbar button), (4) Removed redundant NLPQueryProcessor.swift. |
| 1 Dec 2025 | **Conversational Search:** (1) Added chat-style AI search interface with context awareness, (2) New ConversationalSearchView with message bubbles and document cards, (3) ConversationalAIService maintains conversation history. |
| 1 Dec 2025 | **UI/UX Improvements + Categories→Folders Rename:** (1) FAB now hides on Document Detail View using NavigationPath tracking, (2) Documents List simplified to Apple's standard pattern (icon + title + date), (3) Dashboard cards now tappable to navigate to tabs, (4) Renamed "Categories" to "Folders" throughout including model class (DocumentCategory → DocumentFolder). |
| 1 Dec 2025 | **Fixed PDF Import Bug:** PDF files imported from Files app were failing on save because the system tried to re-encode already-valid PDF data. Added `isPDFData()` detection to use imported PDFs directly. |
| 1 Dec 2025 | **Implemented Phase 4-6:** AI-First Architecture (comprehensive JSON extraction), Re-Analyze feature (PDF image extraction + toolbar button), AI for all import methods (photos + files now route through AI). All previously identified issues resolved. |
| 1 Dec 2025 | **Major Review:** Identified line item extraction bug, missing created date display, missing re-analyze feature, file/photo import AI gap. Added Phase 4-6 implementation plans. |
| 1 Dec 2025 | Implemented Phase 3: Business Card Support (contact fields + extraction) |
| 1 Dec 2025 | Implemented Phase 2: Line Items (DocumentLineItem model + UI) |
| 1 Dec 2025 | Implemented Phase 1: Adaptive UI (DocumentTypeFieldConfig) |
| 1 Dec 2025 | Created consolidated documentation (PAPERCRATE.md) |
| 1 Dec 2025 | Added AI features, thumbnails, adaptive UI planning |
| 30 Nov 2025 | Initial Document Intelligence implementation |
| 27 Nov 2025 | Currency cache, haptic feedback |
| 22 Nov 2025 | Initial project setup |

---

_This document should be updated whenever significant changes are made to the codebase. It serves as the single source of truth for AI-assisted development._
