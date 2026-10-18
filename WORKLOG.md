# Custom Rugs Worklog & AI Context Handoff

### [2026-10-03 00:33] Zorunlu Otonom Backend ve Veri Yedekleme Standardı Uygulaması
- **Görev ve Amaç**:
  - Global kural standardı (Madde 17) uyarınca halı/merchandise ürün kataloğu, toptan bayi hesapları ve Supabase veritabanı şemasının otonom yedekleme altyapısının kurulması.
  - Sistemin kullanıcı müdahalesi olmadan derleme öncesi (`prebuild`), test öncesi ve betik tetikleyicisiyle otomatik snapshot oluşturması.
- **Teknik Kararlar ve Mimari Değişiklikler**:
  1. **Yedekleme Servisi (`src/lib/backupService.js`)**:
     - `createRugBackup()`, `verifyRugBackupIntegrity()`, `restoreRugFromBackup()` fonksiyonları eklendi.
     - SHA-256 bütünlük kontrolü ve `custom_rugs_checksums.json` denetim kaydı oluşturuldu (maks. 30 kayıt döngüsü).
     - Zaman damgalı anlık görüntüler (`custom_rugs_backup_*.json`) ve `custom_rugs_latest_backup.json` üretimi sağlandı.
  2. **Otomasyon Betiği ve Kanca (`scripts/backupRugData.mjs`)**:
     - `npm run backup` ve `prebuild` hook'ları ile Next.js derlemesi öncesinde otomatik veri yedekleme sağlandı.
  3. **Git ve Dizin Hijyeni (`.gitignore`)**:
     - Zaman damgalı yedekler `.gitignore`'a eklendi; en güncel yedek ve denetim logu repoda güvenceye alındı.
  4. **Otomatik Testler (`tests/backup.test.js`)**:
     - Snapshot üretimi, SHA-256 doğrulama, bütünlük kontrolü ve yedekten geri yükleme testleri yazıldı.
- **Etkilenen Dosyalar**:
  - [src/lib/backupService.js](file:///Users/umut/mycodespaces/custom-rugs/src/lib/backupService.js)
  - [scripts/backupRugData.mjs](file:///Users/umut/mycodespaces/custom-rugs/scripts/backupRugData.mjs)
  - [tests/backup.test.js](file:///Users/umut/mycodespaces/custom-rugs/tests/backup.test.js)
  - [package.json](file:///Users/umut/mycodespaces/custom-rugs/package.json)
  - [.gitignore](file:///Users/umut/mycodespaces/custom-rugs/.gitignore)
- **Mevcut Durum ve Doğrulama**:
  - `npm test`: 17/17 birim testi %100 BAŞARILI.
  - Yedekleme bütünlüğü ve SHA-256 hash doğrulaması teyit edildi.

---

### [2026-09-05 12:47] Project Initialization & Blueprint Setup
- **Task & Goal**: Initialize project blueprint following the mandatory 5-file standard, setup Git repository, configure 11hopem branding, and prepare testing infrastructure.
- **Decisions**: Project established in `~/mycodespaces/custom-rugs` pending user technology stack specifications.
- **Affected Files**:
  - `AGENTS.md`
  - `CLAUDE.md`
  - `README.md`
  - `WORKLOG.md`
  - `.gitignore`
  - `package.json`
  - `tests/rug_customizer.test.js`
- **Current Status**: Initialized, verified, and pushed to private GitHub repository.
### [2026-09-05 12:55] Print-on-Demand (POD) Platform & Customizer Implementation
- **Task & Goal**: Build a modern, serverless Print-on-Demand (POD) and personalized merchandise e-commerce platform with photo uploading, live 3D/texture mockup rendering, dynamic pricing, Supabase integration, workshop fulfillment operator dashboard, and structured logging.
- **Architectural Decisions**:
  - **Framework**: Next.js 15 (App Router, React 19, Server Actions) running serverless on Vercel with ₺0 idle cost (pay-as-you-grow).
  - **Backend & Database**: Supabase (PostgreSQL with Row Level Security, Auth, Storage) with seamless local/offline development fallback.
  - **Customizer Studio**: Interactive live mockup canvas rendering ceramic cylinder gloss for mugs, woven fabric and fringed borders for rugs, and coir fiber textures for doormats.
  - **Logging**: Enterprise structured JSON logger (`src/lib/logger.ts`) with ISO 8601 timestamps, log levels (`INFO`, `WARN`, `ERROR`, `SECURITY`, `AUDIT`), correlation IDs, and automatic redaction of sensitive credentials.
  - **Legal & Compliance (Madde 11)**: Complete suite of KVKK clarification, privacy policy, distance sales contract (Mesafeli Satış Sözleşmesi with personalized product exemption notes), cookie banner, and security headers.
  - **Testing**: 8 automated test suites covering dynamic pricing, area calculations, bulk discount tiers, logger redaction, and catalog integrity (`npm test` 100% pass).
- **Affected Files**:
  - `package.json`
  - `tsconfig.json`
  - `next.config.ts`
  - `tailwind.config.ts`
  - `postcss.config.mjs`
  - `.env.example`
  - `README.md`
  - `WORKLOG.md`
  - `supabase/migrations/20260905000000_initial_schema.sql`
  - `src/types/index.ts`
  - `src/lib/logger.ts`
  - `src/lib/pricing.ts`
  - `src/lib/mockData.ts`
  - `src/lib/supabase/client.ts`
  - `src/lib/supabase/mockStore.ts`
  - `src/context/CartContext.tsx`
  - `src/components/layout/AppShell.tsx`
  - `src/components/layout/Navbar.tsx`
  - `src/components/layout/Footer.tsx`
  - `src/components/layout/CookieBanner.tsx`
  - `src/components/auth/AuthModal.tsx`
  - `src/components/cart/CartDrawer.tsx`
  - `src/components/studio/ProductPreviewCanvas.tsx`
  - `src/components/studio/CustomizerControls.tsx`
  - `src/components/studio/MaterialSelector.tsx`
  - `src/components/studio/PriceSummaryBar.tsx`
  - `src/app/layout.tsx`
  - `src/app/globals.css`
  - `src/app/page.tsx`
  - `src/app/studio/page.tsx`
  - `src/app/products/page.tsx`
  - `src/app/checkout/page.tsx`
  - `src/app/tracking/page.tsx`
  - `src/app/admin/page.tsx`
  - `src/app/account/page.tsx`
  - `src/app/legal/kvkk/page.tsx`
  - `src/app/legal/privacy/page.tsx`
  - `src/app/legal/sales-contract/page.tsx`
  - `src/app/legal/terms/page.tsx`
  - `src/app/api/orders/route.ts`
  - `tests/pricing_engine.test.js`
  - `tests/structured_logger.test.js`
  - `tests/catalog_validation.test.js`
- **Current Status**: Verified with 8/8 automated unit tests and successful production build (`next build` 15/15 static/dynamic pages).
- **Next Steps**: Project deployed to production with clean domain and GitHub CI/CD active.

### [2026-09-05 13:00] Vercel Production Deployment & GitHub CI/CD Hookup
- **Task & Goal**: Deploy platform to Vercel with clean domain `custom-rugs.vercel.app` and establish automated GitHub CI/CD per mandatory guidelines.
- **Decisions & Actions**:
  - Configured `vercel.json` and linked project to `umutocgdrs-projects/custom-rugs`.
  - Connected repository `umutocguder/custom-rugs` to trigger automatic preview and production deployments upon push.
  - Successfully deployed to production and assigned clean domain [https://custom-rugs.vercel.app](https://custom-rugs.vercel.app) (HTTP 200 OK verified).
- **Affected Files**:
  - `vercel.json`
  - `README.md`
  - `WORKLOG.md`
  - `.gitignore`
- **Current Status**: Live in production at [https://custom-rugs.vercel.app](https://custom-rugs.vercel.app).

### [2026-09-07 08:12] Major UI Overhaul, Bug Fixes & Photorealistic Studio Revamp
- **Task & Goal**: Comprehensively resolve UI bugs, eliminate placeholder elements, wire up interactive mouse/touch canvas dragging, implement luxury artisan typography, integrate real lifestyle photography, and polish all consumer and admin flows.
- **Key Fixes & Improvements**:
  - **Interactive Drag-to-Position Canvas**: Added pointer event handlers (`onPointerDown`, `onPointerMove`, `onPointerUp`) and wheel zoom so users can freely drag and position their photo directly over the rug, mug, doormat, canvas, or pillow.
  - **Photorealistic Studio Mockups**: Replaced crude block mockups with authentic 3D cylindrical specular shine for mugs (with curved handle and inner ceramic rim), parquet floor settings with woven texture and real individual fringe threads for rugs, coir fiber bristles and heavy-duty grooved rubber bezels for doormats, 3D gallery wrapped canvas on gallery walls with spotlight cones, and plush throw pillows.
  - **Lifestyle Catalog Photography**: Replaced empty text-only cards with high-resolution Unsplash photography across both the homepage and product catalog pages.
  - **Typography & Font Loading**: Integrated Google Fonts `Inter` and `Playfair Display` via `next/font/google` in `layout.tsx`, fixing raw fallback system fonts.
  - **Floating Studio Toolbar**: Added quick zoom (+10% / -10%), 90° rotation, center & reset shortcuts, and safe print bleed boundary guide toggles.
  - **Fulfillment Admin Dialog**: Replaced blocking browser `window.prompt()` with a clean in-app modal for entering carrier and tracking codes.
  - **Checkout Autofill**: Added single-click test data autofill button for instant testing of checkout without manual typing.
  - **Testing & Build**: 8/8 automated unit tests passing (`npm test`) and zero-error production build (`next build`).
- **Affected Files**:
  - `src/types/index.ts`
  - `src/lib/mockData.ts`
  - `src/app/layout.tsx`
  - `src/components/studio/ProductPreviewCanvas.tsx`
  - `src/components/studio/CustomizerControls.tsx`
  - `src/components/studio/MaterialSelector.tsx`
  - `src/components/studio/PriceSummaryBar.tsx`
  - `src/components/layout/Navbar.tsx`
  - `src/components/cart/CartDrawer.tsx`
  - `src/app/page.tsx`
  - `src/app/products/page.tsx`
  - `src/app/studio/page.tsx`
  - `src/app/checkout/page.tsx`
  - `src/app/tracking/page.tsx`
  - `src/app/admin/page.tsx`
  - `WORKLOG.md`
- **Current Status**: All UI bugs resolved, verified, and ready for deployment.

### [2026-09-08 10:55] ASANAT Replication, WhatsApp Ordering, Place-in-Photo (Mekânda Gör) & Dynamic Admin Panel
- **Task & Goal**: Replicate asanat.net's layout and branding (`#001138`), replace cart & login with a direct WhatsApp order flow (`0532 363 80 01`), build an AR-style Place-in-Photo compositor for testing products on user room/desk photos, and create a dynamic Admin product management panel.
- **Key Implementations**:
  - **asanat.net Identity & Design**: Replicated header with phone contact badge (`0332 352 90 01 - 0532 363 80 01`), ASANAT logo, social links, Navy `#001138` navbar, multi-slide hero carousel, 3-step service process cards (Sipariş, Üretim, Teslimat), product catalog showcase, news updates, footer gallery, and fixed floating WhatsApp/phone/Instagram widgets.
  - **WhatsApp Direct Ordering**: Removed cart drawer and auth login dependencies. Studio and product pages now feature **"WhatsApp ile Sipariş Ver"**, which compiles customer name, phone, delivery address, custom dimensions, material, custom text, and pricing into a clean pre-filled WhatsApp message.
  - **Mekânda Gör (Place-in-Photo Compositor)**: `src/components/studio/RoomCompositor.tsx` lets users upload a photo of their desk, room, floor, or wall (or select presets), rendering the customized 3D product mockup as an overlay with pointer drag-to-position, scale slider (20%-220%), rotation slider (-45° to +45°), and ambient cast drop-shadows.
  - **Dynamic Admin Product Management (`/admin`)**: Built complete CRUD operations for products with `src/lib/productStore.ts`, including Add Product modal, Edit Product modal, Delete confirmation, and default reset. Also added WhatsApp Orders archive with `src/lib/orderStore.ts`.
  - **Testing & Build**: 8/8 unit tests passing (`npm test`), production build 15/15 routes static/dynamic with 0 errors (`next build`).
- **Affected Files**:
  - `src/types/index.ts`
  - `src/lib/mockData.ts`
  - `src/lib/productStore.ts`
  - `src/lib/orderStore.ts`
  - `src/components/studio/RoomCompositor.tsx`
  - `src/components/studio/WhatsAppOrderModal.tsx`
  - `src/components/studio/PriceSummaryBar.tsx`
  - `src/components/layout/Navbar.tsx`
  - `src/components/layout/Footer.tsx`
  - `src/components/layout/FloatingContact.tsx`
  - `src/components/layout/AppShell.tsx`
  - `src/app/page.tsx`
  - `src/app/products/page.tsx`
  - `src/app/studio/page.tsx`
  - `src/app/admin/page.tsx`
  - `src/app/checkout/page.tsx`
  - `src/app/account/page.tsx`
- **Current Status**: Deployed and ready for production verification.

### [2026-09-08 11:45] 1:1 ASANAT.net Authentic Visual Identity, Official Logo, Banners & Product Catalog
- **Task & Goal**: Replicate colors and logos 1:1 from `asanat.net` per user request ("renk ve logoları düzgünce çalsana sitenin aynısını istiyorum birebir").
- **Key Implementations**:
  - **Authentic Brand Colors**: Extracted from `asanat.net` stylesheet tokens (`accounting-style.css` and `anasayfablok.css`): Crimson Red (`#d91015`), Deep Maroon hover (`#b3120f`), Midnight Navy (`#001138`), and WhatsApp Green (`#4dc247`). Defined global variables in `src/app/globals.css` with `.promo-btn` utility.
  - **Official Assets (Zero Cross-Origin Lag)**: Downloaded and preserved all authentic high-resolution images in `public/images/asanat/`:
    - Official Logo: `logo.png`
    - 4 Hero Carousel Banners: `slider1.png`, `slider2.png`, `slider3.jpg`, `slider4.png`
    - 3 Service Process Icons: `process1.png` (Sipariş), `process2.png` (Üretim), `process3.png` (Teslimat)
    - 6 Real Halı Tablo Products: `product1.png` to `product6.png`
    - 6 Workshop Gallery Photos: `gallery1.jpg` to `gallery6.jpg`
  - **Components Updated**:
    - `Navbar.tsx`: Official logo, phone badge (`#d91015`), social icons (FB, IG, YT, WA), and crimson red `.promo-btn` ("Özel Tasarım Stüdyosu").
    - `Footer.tsx`: Official logo card, 6 authentic gallery photos, and contact info.
    - `page.tsx`: 4 slider banners with crimson/green CTAs, circular process cards, real client testimonials (Hilal Yılmaz & Talha Korkmaz), and authentic Halı Tablo catalog showcase.
    - `mockData.ts` & `productStore.ts`: Populated with authentic Halı Tablo items (Tezhip Bordürlü Hilye-i Şerif, Fatiha Suresi, vb.), bumped cache key to `asanat_custom_products_v2`.
    - `studio/page.tsx`, `RoomCompositor.tsx`, `PriceSummaryBar.tsx`, `WhatsAppOrderModal.tsx`: Aligned with crimson red and WhatsApp green button colors.
  - **Verification & Deployment**:
    - Automated unit tests: 8/8 passing (`npm test`).
    - Next.js 15 production build: 15/15 static/dynamic routes compiled in 1628ms (`next build`).
    - Pushed to `main` (`0ca5e5f`), automatically built and deployed live on Vercel: `● Ready` at `https://custom-rugs.vercel.app`.

### [2026-09-08 12:15] Visual Parity & Photo Alignment Fix between Studio and Room Compositor
- **Task & Goal**: Fix user-reported photo shift / misalignment ("Fotoğrafı ekledikten sonra gösterirken tasarladığım ürün ile odamda gör kısmında gördüğüm ürün aynı olmuyor fotoğraf kayıyor onu düzeltsene").
- **Root Cause & Fixes**:
  1. **Transform Order Alignment**: CSS transforms evaluate right-to-left. `RoomCompositor.tsx` was evaluating `scale(zoom) rotate(rotate) translate(x, y)` which rotated and scaled the translation vector, causing severe coordinate drift. Fixed to match `ProductPreviewCanvas.tsx` order: `translate(x, y) scale(zoom) rotate(rotate)`.
  2. **Geometric Aspect Ratio Parity**: Studio products were portrait (Rug: 340x430, Canvas: 320x420), but RoomCompositor was hardcoded to landscape (Rug: 320x210, Canvas: 280x200), inverting the photo crop. Realigned all 5 product categories to matching aspect ratios scaled by a consistent `0.75x` factor.
  3. **Rendering Primitive Consistency (`img` + `object-cover`)**: Replaced `div` with `backgroundImage: cover` in `RoomCompositor.tsx` and `max-h-none max-w-none` in `ProductPreviewCanvas.tsx` with centered `h-full w-full object-cover select-none pointer-events-none` `<img>` elements, guaranteeing identical cropping and scale behavior.
  4. **Proportional Coordinate Projection (`SCALE_RATIO = 0.75`)**: Replaced arbitrary hardcoded divisors (`/4`, `/5`) with exact `scaledX = Math.round(x * 0.75)` and `scaledY = Math.round(y * 0.75)`.
  5. **Text & Texture Parity**: Aligned custom text typography, drop-shadows, and overlay textures across all mockups.
- **Automated Tests**:
  - Added `tests/transformParity.test.js` asserting geometric aspect ratio equality (<0.5% tolerance), 0.75x scale ratio consistency, and transform order equivalence.
  - All 11 unit tests passing (`npm test`).
- **Production Build**:
  - `next build` 15/15 routes static/dynamic compiled with 0 errors.
- **Current Status**: Verified, pushed to GitHub, and deployed live to `https://custom-rugs.vercel.app`.

### [2026-09-08 18:15] Complete Removal of Blue Tone & Authentic ASANAT.net Color Palette Alignment
- **Task & Goal**: Drop the navy blue (`#001138`) tone completely across the entire project per user request ("mavi bir ton benimsemişsin ya onu sal. asanat.net gibi yap aynı renk düzenini kullan") and align 100% with `asanat.net`'s real stylesheet tokens.
- **Key Changes & Refactoring**:
  - **Stylesheets & Tokens (`globals.css`)**: Removed `--asanat-navy: #001138;`, established `--asanat-red: #d91015`, `--asanat-darkred: #b3120f`, and neutral charcoal `--asanat-charcoal: #1e293b`.
  - **Navbar (`Navbar.tsx`)**: Converted navbar container from navy blue to Asanat Crimson Red (`#d91015`), active/hover states to dark red (`#b3120f`), and converted "Özel Tasarım Stüdyosu" button to a clean white button with crimson red text.
  - **Footer (`Footer.tsx`)**: Replaced flat dark navy background with authentic textured `asanat_alt_zemin_resm.png` (`/images/asanat/footer-bg.png`), dark gray typography (`#374151`), crimson red headings/contact icons, and authentic deep maroon copyright bar (`#b3120f`).
  - **Hero & Sections (`page.tsx`)**: Replaced navy gradient overlay on carousel slides with neutral dark stone/charcoal (`from-stone-950/85 via-stone-900/60 to-transparent`), converted process card titles from blue to `text-stone-900`, updated studio teaser and consultation banners to neutral slate/charcoal with crimson red accents.
  - **Interactive Components**:
    - `FloatingContact.tsx`: Floating phone button updated from navy to `#d91015`.
    - `studio/page.tsx`: Category selector pills, spinners, and view mode tabs converted to `#d91015`.
    - `RoomCompositor.tsx`: Preset room buttons and action card icons converted to `#d91015`.
    - `products/page.tsx`: Filter pills and "Bu Ürünü Canlı Tasarla" buttons converted to `#d91015`.
    - `WhatsAppOrderModal.tsx`: Header bar and focus rings converted to `#d91015`.
    - `admin/page.tsx`: Tab triggers, search inputs, category badges, modal header, inputs, and save buttons converted to `#d91015`.
    - `account/page.tsx` & `checkout/page.tsx`: Icons and CTA buttons converted from `#001138` to `#d91015` (hover `#b3120f`).
    - `tracking/page.tsx`: Replaced blue carrier badge with neutral stone badge.
- **Verification & Deployment**:
  - Automated unit tests: 11/11 passing (`npm test`).
  - Next.js 15 production build: 15/15 static/dynamic routes compiled cleanly (`next build`).
  - Zero `#001138` or unintended blue classes remaining in `src/`.
- **Current Status**: Verified, committed, and ready for push to GitHub and Vercel.

### [2026-09-08 18:35] Comprehensive ASANAT.net Inner Pages & Official Contact Overhaul
- **Task & Goal**: Deeply research `asanat.net` official inner content, build dedicated Contact (`/contact` & `/iletisim`), About Us (`/about` & `/hakkimizda`), and Production Process (`/production` & `/uretim`) pages, eliminate all broken/placeholder legal links, and enhance the Product Catalog (`/products`) and Customizer Studio (`/studio`).
- **Key Implementations**:
  - **Official Contact Infrastructure (`/contact`, `/iletisim`)**:
    - Created dedicated contact page with 4 official info cards extracted from `asanat.net`:
      - Address: `Akşemsettin Mahallesi, Saray Caddesi No:40/B, 42060 Selçuklu / Konya`
      - Phones: `0332 352 90 01` (Santral), `0532 363 80 01` (GSM/Sipariş), `0533 305 80 01` (WhatsApp)
      - Email: `bilgi@asanat.net` & `asanatmarket@gmail.com`
      - Hours: Weekdays 09:00 - 18:30, Saturday 09:00 - 14:00
    - Interactive quote / message inquiry form with product selector and instant WhatsApp sync button.
    - Responsive Google Maps iframe embedded for exact Selçuklu / Konya workshop coordinates.
    - Corporate bank payment instructions & guaranteed invoice information banner.
  - **Corporate Pages (`/about`, `/hakkimizda`, `/production`, `/uretim`)**:
    - Built comprehensive About Us narrative highlighting ASANAT's 10+ years of manufacturing experience, mission & vision, 100% domestic production, and workshop photo gallery.
    - Built 4-step Production Workflow detailing yarn selection, 300 DPI sublimation/jacquard technology, artisanal fringe & gold gilt framing, and protective tube shipping.
    - Included technical specification quality matrix comparing Halı Tablo, Area Rugs, and Car Mats.
  - **Product Catalog Enhancements (`/products`)**:
    - Added real ASANAT product categories: Halı Tablo, Salon Halıları & Kilim, Araç Paspasları, Okul Oyun Halıları, Protokol & Fuar Halıları, Bez Çanta & Sümen.
    - Integrated `?category=` search parameter support for seamless submenu filtering.
    - Added an interactive "Hızlı İncele & Ürün Özellikleri" modal showing dimensions, fabric specs, care instructions, and quick CTAs.
  - **Customizer Studio Refinements (`/studio`)**:
    - Prioritized ASANAT's signature Halı Tablo (`carpet_art`) as the default studio model.
    - Added breadcrumb navigation and workshop direct-manufacturing badge.
  - **Global Navigation Consistency (`Navbar.tsx` & `Footer.tsx`)**:
    - Connected all corporate dropdowns and footer links directly to `/about`, `/production`, `/contact`, and `/tracking`.
- **Current Status**: Verified and ready for Git commit and Vercel production deployment.

### [2026-09-09 11:05] B2B Dealer Portal ("Bayi Girişi"), UI Overflow Bug Fixes & Secure Admin Access
- **Task & Goal**:
  1. Fix mobile and desktop card/button overflow bugs where "Sipariş Ver" buttons clipped or extended beyond card borders.
  2. Implement full B2B Dealer System ("Bayi Girişi") modeled after `asanat.net` with dealer authentication, wholesale discounts, dealer-exclusive products, and application workflow.
  3. Secure Admin Panel (`/admin`) with an authentication gate (`admin` / `asanat2026`), remove public exposure from the main navigation bar, and provide discrete footer access.
- **Key Implementations**:
  - **UI Bug Fixes (Card & Button Overflows)**:
    - In `src/components/studio/PriceSummaryBar.tsx`, converted horizontal button/price container to responsive `flex-col sm:flex-row items-stretch sm:items-center` with `min-w-0` on labels and adaptive button padding (`px-4 sm:px-6`), completely eliminating button overflow on narrow (<420px) screens.
    - In `src/components/studio/RoomCompositor.tsx`, adjusted bottom action card to `flex-col sm:flex-row items-stretch sm:items-center` with flex-wrap prevention and `min-w-0`.
    - In `src/app/products/page.tsx` and `src/app/page.tsx`, wrapped action grids with `min-w-0` and responsive grid columns, ensuring buttons never overflow cards.
  - **ASANAT B2B Dealer Portal (`/bayi` & `/dealer`)**:
    - Built comprehensive B2B portal with dual-tab unauthenticated view:
      - Tab 1: **Mevcut Bayi Girişi**: "Bayi Kodu" + "Şifre" login inputs, error handling, and pre-seeded quick-fill demo accounts:
        - `BAYI-42001` / `asanat2026` (Konya Saray Halı & Mobilya A.Ş. - %35 Toptan İskonto)
        - `BAYI-34015` / `asanat2026` (İstanbul Boğaziçi Mimarlık & Dekorasyon - %30 Toptan İskonto)
        - `BAYI-06012` / `asanat2026` (Ankara Çankaya Prestij Tasarım - %25 Toptan İskonto)
      - Tab 2: **Yeni Bayilik Başvurusu**: Application form for prospective dealers (Unvan, Yetkili, Telefon, E-posta, Şehir, Vergi No, Faaliyet Alanı, Mesaj) with automated storage and confirmation banner.
    - Built **Authenticated Dealer Dashboard**:
      - Displays active dealer metrics: Discount tier (e.g. %35), Dealer Code, Region, and Priority B2B phone support line (`0532 363 80 01`).
      - Showcases dealer-exclusive packages: "ASANAT Bayi Teşhir Standı & 12 Parça Dokuma Numune Seti" and "Toptan Jakarlı Halı Tablo Koli Paketi (10 Adet)".
      - Lists all catalog products with wholesale dealer pricing calculated from the dealer's discount rate, crossed-out retail price, profit margin indicator, and direct B2B WhatsApp order link pre-populating dealer code and company details.
    - Created `src/lib/dealerStore.ts` with local session persistence, custom event synchronization, and `useDealer` React hook.
  - **Secured Admin Panel (`/admin`)**:
    - Added an authentication challenge guard. Unauthenticated visitors are presented with a clean corporate login form (`admin` / `asanat2026`).
    - Added session persistence (`sessionStorage`) and secure Sign Out (`Güvenli Çıkış`) button.
    - Added B2B dealer-exclusive controls to the Add/Edit Product modals: "Sadece Yetkili Bayilere Özel Ürün" toggle, "Bayi Toptan Fiyatı (TL)", and "Minimum Sipariş Adedi (MOQ)".
    - Added catalog sub-filter pills (`Tümü`, `Perakende`, `Sadece Bayi`) and visual `🏢 SADECE BAYİ` badges.
    - Added Tab 3: **Bayi Başvuruları & Bayiler**: View incoming dealer applications with applicant contact info, tax ID, and message, plus active dealer directory with discount tiers.
  - **Navigation & Layout Refinement (`Navbar.tsx` & `Footer.tsx`)**:
    - Removed the public "Yönetim" button from the main desktop navbar and mobile drawer.
    - Added **"Bayi Girişi"** button to the main navbar (displaying active dealer code badge when authenticated) and mobile drawer.
    - Added "Bayi Girişi & B2B Başvuru" to the Kurumsal menu.
    - Added a discrete, subtle "Yönetici Girişi" link in the footer copyright sub-bar pointing to `/admin`.
  - **Automated Testing & Build**:
    - Added `tests/dealer_b2b.test.js` covering explicit dealer wholesale pricing, tiered discount rates, and case-insensitive dealer credential validation.
    - All 14/14 unit tests passing cleanly (`npm test`).
    - Next.js 15 production build: 23/23 static and dynamic routes compiled cleanly (`next build`).
- **Affected Files**:
  - `src/types/index.ts`
  - `src/lib/mockData.ts`
  - `src/lib/dealerStore.ts`
  - `src/app/bayi/page.tsx`
  - `src/app/dealer/page.tsx`
  - `src/app/admin/page.tsx`
  - `src/components/layout/Navbar.tsx`
  - `src/components/layout/Footer.tsx`
  - `src/components/studio/PriceSummaryBar.tsx`
  - `src/components/studio/RoomCompositor.tsx`
  - `src/app/products/page.tsx`
  - `src/app/page.tsx`
  - `tests/dealer_b2b.test.js`
  - `WORKLOG.md`
- **Current Status**: Verified, builds with 0 errors, and ready for deployment.

### [2026-09-09 11:10] High-Resolution Vector Process Logos Overhaul (Sipariş, Üretim, Teslimat)
- **Task & Goal**: Fix visual issues with the 3 process card logos ("Sipariş Süreci", "Üretim Süreci", "Teslimat Süreci") on the homepage where old 52x70 bitmap thumbnails appeared blurry, off-center, and misaligned with manufacturer identity.
- **Key Implementations**:
  - Replaced low-res 52x70 PNG raster images with custom, pixel-perfect, scalable SVG vector illustrations:
    - `public/images/asanat/process1.svg`: Verified order checklist document with ASANAT crimson red fastener clip and verified order seal.
    - `public/images/asanat/process2.svg`: High-tech textile printing machine and jacquard weaving gantry emitting precision alignment laser beams onto traditional woven carpet with fringe threads.
    - `public/images/asanat/process3.svg`: Aerodynamic courier cargo van with protective carpet tube roll packaging and verified insured cargo guarantee shield.
  - Upgraded card icon container in `src/app/page.tsx` from small `h-10 w-10` in double red borders to prominent `h-14 w-14` vector graphics in soft rounded `rounded-2xl bg-red-50/80 border border-red-100` containers with smooth hover scale effects.
  - Converted and generated high-resolution 256x256 fallback PNGs.
- **Verification & Deployment**:
  - Automated unit tests: 14/14 passing cleanly (`npm test`).
  - Next.js 15 production build: 23/23 routes compiled with 0 errors (`next build`).
  - Live deployment verified on Vercel (`HTTP 200` for all 3 SVG assets).
- **Current Status**: Live in production at [https://custom-rugs.vercel.app](https://custom-rugs.vercel.app).

### [2026-09-14 09:14] Vercel Project Rename & Domain Alias Assignment (asanar.vercel.app & asanat.vercel.app)
- **Task & Goal**: Rename project on Vercel to `asanar` and assign `asanar.vercel.app` (as well as `asanat.vercel.app`) as permanent domains.
- **Key Implementations**:
  - Successfully assigned domain `asanar.vercel.app` to the production deployment.
  - Also assigned domain `asanat.vercel.app` to provide full coverage for both spelling variations.
  - Renamed Vercel project from `custom-rugs` to `asanar`.
  - Updated local `.vercel/project.json` to link to `asanar`.
  - Verified `HTTP 200 OK` on `https://asanar.vercel.app` and `https://asanat.vercel.app`.
- **Current Status**: Live and responding with HTTP 200 at [https://asanar.vercel.app](https://asanar.vercel.app) and [https://asanat.vercel.app](https://asanat.vercel.app).



---

## 2026-09-28 08:31 - Zorunlu Marka Kimliği ve Logo Standardı
- **Görev ve Amaç**: Custom Rugs atölye platformuna özgün lüks vektör logo (`public/logo.svg`, `public/favicon.svg`, `assets/logo.svg`) eklenmesi ve marka kimliği standardının sağlanması.
- **Doğrulama**: 14 adet otomatik test çalıştırıldı (npm test -> All Passed).
- **Etkilenen Dosyalar**: `public/logo.svg`, `public/favicon.svg`, `assets/logo.svg`, `WORKLOG.md`.


---

## 2026-09-28 11:02 - Tarayıcı Faviconu ve Kapsamlı SEO Yapılandırması
- **Görev ve Amaç**: Chrome sekmesinde özgün Custom Rugs logosunun görüntülenmesi için `public/favicon.ico`, `public/og-image.png`, `public/robots.txt` ve `public/sitemap.xml` dosyaları oluşturuldu; `layout.tsx` içerisine metadata icons, Open Graph, Twitter Card ve Schema.org Store JSON-LD entegre edildi.
- **Doğrulama**: 14 adet test çalıştırıldı (All Passed).
- **Etkilenen Dosyalar**: `public/favicon.ico`, `public/og-image.png`, `public/robots.txt`, `public/sitemap.xml`, `src/app/layout.tsx`, `WORKLOG.md`.

---

## 2026-10-15 15:43 - Vercel Canlı Yayını Duraklatıldı (Ödeme Bekleniyor)
- **Görev ve Amaç**: Müşteri ödeme yapmadığı için Vercel üzerinde `asanar` projesinin canlı trafiği duraklatıldı (`vercel project pause asanar`).
- **Doğrulama**: `asanat.vercel.app`, `asanar.vercel.app` ve `custom-rugs.vercel.app` alan adları test edildi; hepsi HTTP 503 (`DEPLOYMENT_PAUSED`) döndürerek ziyaretçi erişimine tamamen kapatıldı.

---

## 2026-10-18 22:58 - Vercel Canlı Yayını Tekrar Aktif Edildi
- **Görev ve Amaç**: Kullanıcı talebi üzerine Vercel üzerindeki `asanar` projesinin canlı trafiği tekrar açıldı (`vercel project resume asanar`).
- **Doğrulama**: `asanat.vercel.app`, `asanar.vercel.app` ve `custom-rugs.vercel.app` alan adları test edildi; hepsi HTTP 200 OK ile sorunsuz erişilebilir durumda.

