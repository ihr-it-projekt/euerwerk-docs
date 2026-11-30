import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitepress';
import lightbox from 'vitepress-plugin-lightbox';
import llmstxt, { copyOrDownloadAsMarkdownButtons } from 'vitepress-plugin-llms';
import { applyAutoDescription, buildDocsSeoHead, DOCS_HOSTNAME } from './seo';

const DOCS_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export default defineConfig({
  title: 'EÜRwerk Dokumentation',
  srcDir: '.',
  srcExclude: ['README.md'],
  cleanUrls: true,
  lastUpdated: true,

  sitemap: {
    hostname: DOCS_HOSTNAME,
  },

  transformPageData(pageData) {
    applyAutoDescription(pageData, DOCS_ROOT);
  },

  transformHead(context) {
    return buildDocsSeoHead(context, DOCS_ROOT);
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/images/EUERWerkLogo.svg' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#004b87' }],
  ],

  vite: {
    plugins: [llmstxt()],
  },

  markdown: {
    config: (md) => {
      md.use(lightbox, {});
      md.use(copyOrDownloadAsMarkdownButtons);
    },
  },

  themeConfig: {
    logo: {
      light: '/images/EUERWerkLogo.svg',
      dark: '/images/EUERWerkLogo-dark.svg',
      alt: 'EÜRwerk',
    },
    siteTitle: false,

    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: 'Dokumentation durchsuchen',
                buttonAriaLabel: 'Dokumentation durchsuchen',
              },
              modal: {
                displayDetails: 'Detailansicht anzeigen',
                resetButtonTitle: 'Suche zurücksetzen',
                backButtonTitle: 'Suche schließen',
                noResultsText: 'Keine Ergebnisse für',
                footer: {
                  selectText: 'Auswählen',
                  navigateText: 'Navigieren',
                  closeText: 'Schließen',
                },
              },
            },
          },
          en: {
            translations: {
              button: {
                buttonText: 'Search documentation',
                buttonAriaLabel: 'Search documentation',
              },
              modal: {
                displayDetails: 'Display detailed list',
                resetButtonTitle: 'Reset search',
                backButtonTitle: 'Close search',
                noResultsText: 'No results for',
                footer: {
                  selectText: 'Select',
                  navigateText: 'Navigate',
                  closeText: 'Close',
                },
              },
            },
          },
          tr: {
            translations: {
              button: {
                buttonText: 'Dokümantasyonda ara',
                buttonAriaLabel: 'Dokümantasyonda ara',
              },
              modal: {
                displayDetails: 'Ayrıntılı listeyi göster',
                resetButtonTitle: 'Aramayı sıfırla',
                backButtonTitle: 'Aramayı kapat',
                noResultsText: 'Sonuç bulunamadı:',
                footer: {
                  selectText: 'Seç',
                  navigateText: 'Gezin',
                  closeText: 'Kapat',
                },
              },
            },
          },
          ru: {
            translations: {
              button: {
                buttonText: 'Поиск по документации',
                buttonAriaLabel: 'Поиск по документации',
              },
              modal: {
                displayDetails: 'Подробный список',
                resetButtonTitle: 'Сбросить поиск',
                backButtonTitle: 'Закрыть поиск',
                noResultsText: 'Ничего не найдено по запросу',
                footer: {
                  selectText: 'Выбрать',
                  navigateText: 'Навигация',
                  closeText: 'Закрыть',
                },
              },
            },
          },
        },
      },
    },
  },

  locales: {
    root: {
      label: 'Deutsch',
      lang: 'de-DE',
      title: 'EÜRwerk Dokumentation',
      description:
        'Offizielle Benutzer- und Funktionsdokumentation für EÜRwerk – einfache, GoBD-konforme Buchhaltung und EÜR.',
      themeConfig: {
        nav: [
          { text: 'Startseite', link: '/' },
          { text: 'Einstieg', link: '/einstieg/' },
          { text: 'Verkauf & E-Rechnung', link: '/verkauf/rechnungen' },
          { text: 'Steuern & ELSTER', link: '/steuern/euer-anlage' },
          { text: 'Dokumentationsplan', link: '/dokumentationsplan' },
          { text: 'Zur EÜRwerk App', link: 'https://app.euerwerk.net' },
        ],
        sidebar: [
          {
            text: 'Einstieg & Grundlagen',
            collapsed: false,
            items: [
              { text: 'Überblick EÜRwerk', link: '/einstieg/' },
              { text: 'Erste Schritte & Einrichtung', link: '/einstieg/erste-schritte' },
              { text: 'GoBD & Festschreibung', link: '/einstieg/gobd-grundlagen' },
              { text: 'Datenimport & Migration', link: '/einstieg/migration' },
            ],
          },
          {
            text: 'Verkauf & Fakturierung',
            collapsed: false,
            items: [
              { text: 'Rechnungen & Pflichtangaben', link: '/verkauf/rechnungen' },
              { text: 'E-Rechnung (ZUGFeRD / XRechnung)', link: '/verkauf/e-rechnung' },
              { text: 'Angebote, Aufträge & Lieferscheine', link: '/verkauf/angebote-auftraege' },
              { text: 'Gutschriften & Stornorechnungen', link: '/verkauf/gutschriften-storno' },
              { text: 'Wiederkehrende Rechnungen', link: '/verkauf/wiederkehrende-rechnungen' },
              { text: 'Mahnwesen & Verzugszinsen', link: '/verkauf/mahnwesen' },
              { text: 'Briefpapier, Vorlagen & Nummernkreise', link: '/verkauf/briefpapier-vorlagen' },
            ],
          },
          {
            text: 'Belege, Ausgaben & Anlagen',
            collapsed: false,
            items: [
              { text: 'Belege erfassen & OCR', link: '/belege/belege-erfassen' },
              { text: 'Wiederkehrende Belege & 10-Tage-Regel', link: '/belege/wiederkehrende-belege' },
              { text: 'Anlagevermögen, AfA & GWG', link: '/belege/anlagevermoegen-afa' },
              { text: 'Kategorien, Kostenstellen & § 13b', link: '/belege/kategorien-kostenstellen' },
            ],
          },
          {
            text: 'Banking & Zahlungsverkehr',
            collapsed: false,
            items: [
              { text: 'Bankkonten, PSD2 & Import', link: '/banking/bankkonten-import' },
              { text: 'Zahlungsabgleich, Skonto & Umbuchung', link: '/banking/zahlungsabgleich' },
              { text: 'Zahlungsvorschläge & SEPA', link: '/banking/sepa-zahlungen' },
              { text: 'Kassenbuch & Bargeldführung', link: '/banking/kassenbuch' },
            ],
          },
          {
            text: 'Kontakte, Artikel & Zeit',
            collapsed: true,
            items: [
              { text: 'Kontakte (Debitoren & Kreditoren)', link: '/stammdaten/kontakte' },
              { text: 'Artikel, Produkte & Lager', link: '/stammdaten/artikel-produkte' },
              { text: 'Zeiterfassung & Aufgaben', link: '/stammdaten/zeiterfassung-aufgaben' },
            ],
          },
          {
            text: 'Buchhaltung & Abschluss',
            collapsed: true,
            items: [
              { text: 'Buchungsjournal & Sachkonten', link: '/buchhaltung/journal-sachkonten' },
              { text: 'Eröffnungsbilanzen & Jahresabschluss', link: '/buchhaltung/eroeffnungsbilanzen-jahresabschluss' },
            ],
          },
          {
            text: 'Steuern, ELSTER & Export',
            collapsed: false,
            items: [
              { text: 'EÜR & Anlage AVEÜR', link: '/steuern/euer-anlage' },
              { text: 'UStVA & ELSTER (ERiC)', link: '/steuern/ustva-elster' },
              { text: 'Steuerfristenkalender', link: '/steuern/steuerfristen' },
              { text: 'DATEV-Export & Steuerberater', link: '/steuern/ebilanz-steuerberater' },
            ],
          },
          {
            text: 'Berichte & Controlling',
            collapsed: true,
            items: [
              { text: 'Standardberichte (BWA, SuSa, GuV, Bilanz)', link: '/berichte/standardberichte' },
              { text: 'Controlling & Analytics (16 Module)', link: '/berichte/analytics-controlling' },
            ],
          },
          {
            text: 'Konto, Team, Sicherheit & API',
            collapsed: true,
            items: [
              { text: 'Sicherheit, 2FA & Audit-Log', link: '/einstellungen/sicherheit-audit' },
              { text: 'Mandanten, Team & Rollen', link: '/einstellungen/team-rollen' },
              { text: 'REST-API v1, Scalar & Webhooks', link: '/einstellungen/api-webhooks' },
              { text: 'Abonnement, Stripe & Kündigung', link: '/einstellungen/abonnement-einstellungen' },
            ],
          },
          {
            text: 'Gesamtübersicht',
            collapsed: true,
            items: [
              { text: 'Dokumentationsplan & Gesetzesübersicht', link: '/dokumentationsplan' },
            ],
          },
        ],
        outline: { label: 'Auf dieser Seite', level: [2, 3] },
        docFooter: { prev: 'Vorherige Seite', next: 'Nächste Seite' },
        darkModeSwitchLabel: 'Darstellung',
        lightModeSwitchTitle: 'Zum hellen Modus wechseln',
        darkModeSwitchTitle: 'Zum dunklen Modus wechseln',
        sidebarMenuLabel: 'Menü',
        returnToTopLabel: 'Nach oben',
        langMenuLabel: 'Sprache wechseln',
        lastUpdated: { text: 'Zuletzt aktualisiert' },
        footer: {
          message:
            'Rechtlicher Hinweis: Diese Dokumentation ersetzt keine individuelle Steuer- oder Rechtsberatung.',
          copyright: '© EÜRwerk – Einfache, GoBD-konforme Buchhaltung',
        },
      },
    },

    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'EÜRwerk Documentation',
      description:
        'Official user and feature documentation for EÜRwerk – simple, GoBD-compliant German accounting and EÜR.',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Getting Started', link: '/en/einstieg/' },
          { text: 'Sales & E-Invoicing', link: '/en/verkauf/rechnungen' },
          { text: 'Taxes & ELSTER', link: '/en/steuern/euer-anlage' },
          { text: 'Documentation Plan', link: '/en/dokumentationsplan' },
          { text: 'Open EÜRwerk App', link: 'https://app.euerwerk.net' },
        ],
        sidebar: [
          {
            text: 'Getting Started & Basics',
            collapsed: false,
            items: [
              { text: 'EÜRwerk Overview', link: '/en/einstieg/' },
              { text: 'First Steps & Setup', link: '/en/einstieg/erste-schritte' },
              { text: 'GoBD & Enshrining', link: '/en/einstieg/gobd-grundlagen' },
              { text: 'Data Import & Migration', link: '/en/einstieg/migration' },
            ],
          },
          {
            text: 'Sales & Invoicing',
            collapsed: false,
            items: [
              { text: 'Invoices & Mandatory Fields', link: '/en/verkauf/rechnungen' },
              { text: 'E-Invoicing (ZUGFeRD / XRechnung)', link: '/en/verkauf/e-rechnung' },
              { text: 'Quotes, Orders & Delivery Notes', link: '/en/verkauf/angebote-auftraege' },
              { text: 'Credit Notes & Cancellations', link: '/en/verkauf/gutschriften-storno' },
              { text: 'Recurring Invoices', link: '/en/verkauf/wiederkehrende-rechnungen' },
              { text: 'Dunning & Default Interest', link: '/en/verkauf/mahnwesen' },
              { text: 'Letterhead, Templates & Sequences', link: '/en/verkauf/briefpapier-vorlagen' },
            ],
          },
          {
            text: 'Vouchers, Expenses & Assets',
            collapsed: false,
            items: [
              { text: 'Vouchers, OCR & Duplicates', link: '/en/belege/belege-erfassen' },
              { text: 'Recurring Vouchers & 10-Day Rule', link: '/en/belege/wiederkehrende-belege' },
              { text: 'Fixed Assets, AfA & GWG', link: '/en/belege/anlagevermoegen-afa' },
              { text: 'Categories, Cost Centres & § 13b', link: '/en/belege/kategorien-kostenstellen' },
            ],
          },
          {
            text: 'Banking & Payments',
            collapsed: false,
            items: [
              { text: 'Bank Accounts, PSD2 & Import', link: '/en/banking/bankkonten-import' },
              { text: 'Payment Reconciliation & Skonto', link: '/en/banking/zahlungsabgleich' },
              { text: 'Payment Proposals & SEPA', link: '/en/banking/sepa-zahlungen' },
              { text: 'Cash Book & Cash Management', link: '/en/banking/kassenbuch' },
            ],
          },
          {
            text: 'Contacts, Products & Time',
            collapsed: true,
            items: [
              { text: 'Contacts (Debtors & Creditors)', link: '/en/stammdaten/kontakte' },
              { text: 'Products, Units & Inventory', link: '/en/stammdaten/artikel-produkte' },
              { text: 'Time Tracking & Tasks', link: '/en/stammdaten/zeiterfassung-aufgaben' },
            ],
          },
          {
            text: 'Accounting & Year-End',
            collapsed: true,
            items: [
              { text: 'Journal & General Ledger', link: '/en/buchhaltung/journal-sachkonten' },
              { text: 'Opening Balances & Year-End', link: '/en/buchhaltung/eroeffnungsbilanzen-jahresabschluss' },
            ],
          },
          {
            text: 'Taxes, ELSTER & Export',
            collapsed: false,
            items: [
              { text: 'EÜR & Asset Schedule (AVEÜR)', link: '/en/steuern/euer-anlage' },
              { text: 'VAT Return (UStVA) & ELSTER', link: '/en/steuern/ustva-elster' },
              { text: 'Tax Deadlines Calendar', link: '/en/steuern/steuerfristen' },
              { text: 'DATEV Export & Tax Advisor', link: '/en/steuern/ebilanz-steuerberater' },
            ],
          },
          {
            text: 'Reports & Analytics',
            collapsed: true,
            items: [
              { text: 'Standard Reports (BWA, SuSa, P&L)', link: '/en/berichte/standardberichte' },
              { text: 'Controlling & Analytics (16 Modules)', link: '/en/berichte/analytics-controlling' },
            ],
          },
          {
            text: 'Account, Team, Security & API',
            collapsed: true,
            items: [
              { text: 'Security, 2FA & Audit Log', link: '/en/einstellungen/sicherheit-audit' },
              { text: 'Tenants, Team & Roles', link: '/en/einstellungen/team-rollen' },
              { text: 'REST API v1, Scalar & Webhooks', link: '/en/einstellungen/api-webhooks' },
              { text: 'Subscription, Stripe & Cancellation', link: '/en/einstellungen/abonnement-einstellungen' },
            ],
          },
          {
            text: 'Overview',
            collapsed: true,
            items: [
              { text: 'Documentation Plan & Legal Index', link: '/en/dokumentationsplan' },
            ],
          },
        ],
        outline: { label: 'On this page', level: [2, 3] },
        docFooter: { prev: 'Previous page', next: 'Next page' },
        darkModeSwitchLabel: 'Appearance',
        lightModeSwitchTitle: 'Switch to light theme',
        darkModeSwitchTitle: 'Switch to dark theme',
        sidebarMenuLabel: 'Menu',
        returnToTopLabel: 'Return to top',
        langMenuLabel: 'Change language',
        lastUpdated: { text: 'Last updated' },
        footer: {
          message:
            'Legal notice: This documentation does not replace individual tax or legal advice.',
          copyright: '© EÜRwerk – Simple, GoBD-compliant Accounting',
        },
      },
    },

    tr: {
      label: 'Türkçe',
      lang: 'tr-TR',
      link: '/tr/',
      title: 'EÜRwerk Dokümantasyonu',
      description:
        'EÜRwerk resmi kullanıcı ve özellik dokümantasyonu – Almanya için GoBD uyumlu basit muhasebe ve EÜR.',
      themeConfig: {
        nav: [
          { text: 'Ana Sayfa', link: '/tr/' },
          { text: 'Başlangıç', link: '/tr/einstieg/' },
          { text: 'Satış ve E-Fatura', link: '/tr/verkauf/rechnungen' },
          { text: 'Vergiler ve ELSTER', link: '/tr/steuern/euer-anlage' },
          { text: 'Dokümantasyon Planı', link: '/tr/dokumentationsplan' },
          { text: 'EÜRwerk Uygulaması', link: 'https://app.euerwerk.net' },
        ],
        sidebar: [
          {
            text: 'Başlangıç ve Temel Bilgiler',
            collapsed: false,
            items: [
              { text: 'EÜRwerk Genel Bakış', link: '/tr/einstieg/' },
              { text: 'İlk Adımlar ve Kurulum', link: '/tr/einstieg/erste-schritte' },
              { text: 'GoBD ve Kesinleştirme', link: '/tr/einstieg/gobd-grundlagen' },
              { text: 'Veri İçe Aktarma ve Geçiş', link: '/tr/einstieg/migration' },
            ],
          },
          {
            text: 'Satış ve Faturalama',
            collapsed: false,
            items: [
              { text: 'Faturalar ve Zorunlu Bilgiler', link: '/tr/verkauf/rechnungen' },
              { text: 'E-Fatura (ZUGFeRD / XRechnung)', link: '/tr/verkauf/e-rechnung' },
              { text: 'Teklifler, Siparişler ve İrsaliyeler', link: '/tr/verkauf/angebote-auftraege' },
              { text: 'Alacak Dekontları ve İptaller', link: '/tr/verkauf/gutschriften-storno' },
              { text: 'Tekrarlayan Faturalar', link: '/tr/verkauf/wiederkehrende-rechnungen' },
              { text: 'İhtar Süreci ve Gecikme Faizi', link: '/tr/verkauf/mahnwesen' },
              { text: 'Antetli Kağıt, Şablonlar ve Numaralandırma', link: '/tr/verkauf/briefpapier-vorlagen' },
            ],
          },
          {
            text: 'Belgeler, Giderler ve Demirbaşlar',
            collapsed: false,
            items: [
              { text: 'Belge Girişi ve OCR', link: '/tr/belege/belege-erfassen' },
              { text: 'Tekrarlayan Belgeler ve 10 Gün Kuralı', link: '/tr/belege/wiederkehrende-belege' },
              { text: 'Duran Varlıklar, AfA ve GWG', link: '/tr/belege/anlagevermoegen-afa' },
              { text: 'Kategoriler, Maliyet Merkezleri ve § 13b', link: '/tr/belege/kategorien-kostenstellen' },
            ],
          },
          {
            text: 'Bankacılık ve Ödemeler',
            collapsed: false,
            items: [
              { text: 'Banka Hesapları, PSD2 ve İçe Aktarma', link: '/tr/banking/bankkonten-import' },
              { text: 'Ödeme Eşleştirme ve İskonto', link: '/tr/banking/zahlungsabgleich' },
              { text: 'Ödeme Önerileri ve SEPA', link: '/tr/banking/sepa-zahlungen' },
              { text: 'Kasa Defteri ve Nakit Yönetimi', link: '/tr/banking/kassenbuch' },
            ],
          },
          {
            text: 'Kişiler, Ürünler ve Zaman',
            collapsed: true,
            items: [
              { text: 'Kişiler (Müşteriler ve Tedarikçiler)', link: '/tr/stammdaten/kontakte' },
              { text: 'Ürünler, Birimler ve Stok', link: '/tr/stammdaten/artikel-produkte' },
              { text: 'Zaman Takibi ve Görevler', link: '/tr/stammdaten/zeiterfassung-aufgaben' },
            ],
          },
          {
            text: 'Muhasebe ve Yıl Sonu',
            collapsed: true,
            items: [
              { text: 'Yevmiye ve Büyük Defter', link: '/tr/buchhaltung/journal-sachkonten' },
              { text: 'Açılış Bilançosu ve Yıl Sonu Kapanışı', link: '/tr/buchhaltung/eroeffnungsbilanzen-jahresabschluss' },
            ],
          },
          {
            text: 'Vergiler, ELSTER ve Dışa Aktarma',
            collapsed: false,
            items: [
              { text: 'EÜR ve AVEÜR Cetveli', link: '/tr/steuern/euer-anlage' },
              { text: 'KDV Beyannamesi (UStVA) ve ELSTER', link: '/tr/steuern/ustva-elster' },
              { text: 'Vergi Takvimi', link: '/tr/steuern/steuerfristen' },
              { text: 'DATEV Dışa Aktarma ve Mali Müşavir', link: '/tr/steuern/ebilanz-steuerberater' },
            ],
          },
          {
            text: 'Raporlar ve Kontroling',
            collapsed: true,
            items: [
              { text: 'Standart Raporlar (BWA, SuSa, K/Z, Bilanço)', link: '/tr/berichte/standardberichte' },
              { text: 'Kontroling ve Analitik (16 Modül)', link: '/tr/berichte/analytics-controlling' },
            ],
          },
          {
            text: 'Hesap, Ekip, Güvenlik ve API',
            collapsed: true,
            items: [
              { text: 'Güvenlik, 2FA ve Denetim Günlüğü', link: '/tr/einstellungen/sicherheit-audit' },
              { text: 'Kiracılar, Ekip ve Roller', link: '/tr/einstellungen/team-rollen' },
              { text: 'REST API v1, Scalar ve Webhooklar', link: '/tr/einstellungen/api-webhooks' },
              { text: 'Abonelik, Stripe ve İptal', link: '/tr/einstellungen/abonnement-einstellungen' },
            ],
          },
          {
            text: 'Genel Bakış',
            collapsed: true,
            items: [
              { text: 'Dokümantasyon Planı ve Yasal Dizin', link: '/tr/dokumentationsplan' },
            ],
          },
        ],
        outline: { label: 'Bu sayfada', level: [2, 3] },
        docFooter: { prev: 'Önceki sayfa', next: 'Sonraki sayfa' },
        darkModeSwitchLabel: 'Görünüm',
        lightModeSwitchTitle: 'Açık temaya geç',
        darkModeSwitchTitle: 'Koyu temaya geç',
        sidebarMenuLabel: 'Menü',
        returnToTopLabel: 'Yukarı çık',
        langMenuLabel: 'Dili değiştir',
        lastUpdated: { text: 'Son güncelleme' },
        footer: {
          message:
            'Yasal uyarı: Bu dokümantasyon bireysel vergi veya hukuk danışmanlığının yerini tutmaz.',
          copyright: '© EÜRwerk – GoBD Uyumlu Basit Muhasebe',
        },
      },
    },

    ru: {
      label: 'Русский',
      lang: 'ru-RU',
      link: '/ru/',
      title: 'Документация EÜRwerk',
      description:
        'Официальная пользовательская документация EÜRwerk – простая бухгалтерия и EÜR в соответствии с GoBD (Германия).',
      themeConfig: {
        nav: [
          { text: 'Главная', link: '/ru/' },
          { text: 'Начало работы', link: '/ru/einstieg/' },
          { text: 'Продажи и E-Rechnung', link: '/ru/verkauf/rechnungen' },
          { text: 'Налоги и ELSTER', link: '/ru/steuern/euer-anlage' },
          { text: 'План документации', link: '/ru/dokumentationsplan' },
          { text: 'Открыть EÜRwerk', link: 'https://app.euerwerk.net' },
        ],
        sidebar: [
          {
            text: 'Начало работы и основы',
            collapsed: false,
            items: [
              { text: 'Обзор EÜRwerk', link: '/ru/einstieg/' },
              { text: 'Первые шаги и настройка', link: '/ru/einstieg/erste-schritte' },
              { text: 'GoBD и фиксация документов', link: '/ru/einstieg/gobd-grundlagen' },
              { text: 'Импорт данных и миграция', link: '/ru/einstieg/migration' },
            ],
          },
          {
            text: 'Продажи и выставление счетов',
            collapsed: false,
            items: [
              { text: 'Счета и обязательные реквизиты', link: '/ru/verkauf/rechnungen' },
              { text: 'E-Rechnung (ZUGFeRD / XRechnung)', link: '/ru/verkauf/e-rechnung' },
              { text: 'Предложения, заказы и накладные', link: '/ru/verkauf/angebote-auftraege' },
              { text: 'Кредит-ноты и сторнирование', link: '/ru/verkauf/gutschriften-storno' },
              { text: 'Регулярные счета', link: '/ru/verkauf/wiederkehrende-rechnungen' },
              { text: 'Напоминания и пени', link: '/ru/verkauf/mahnwesen' },
              { text: 'Бланк, шаблоны и нумерация', link: '/ru/verkauf/briefpapier-vorlagen' },
            ],
          },
          {
            text: 'Документы, расходы и активы',
            collapsed: false,
            items: [
              { text: 'Ввод документов и OCR', link: '/ru/belege/belege-erfassen' },
              { text: 'Регулярные расходы и правило 10 дней', link: '/ru/belege/wiederkehrende-belege' },
              { text: 'Основные средства, AfA и GWG', link: '/ru/belege/anlagevermoegen-afa' },
              { text: 'Категории, МВЗ и § 13b UStG', link: '/ru/belege/kategorien-kostenstellen' },
            ],
          },
          {
            text: 'Банкинг и платежи',
            collapsed: false,
            items: [
              { text: 'Банковские счета, PSD2 и импорт', link: '/ru/banking/bankkonten-import' },
              { text: 'Сверка платежей и скидка (Skonto)', link: '/ru/banking/zahlungsabgleich' },
              { text: 'Платежные поручения и SEPA', link: '/ru/banking/sepa-zahlungen' },
              { text: 'Кассовая книга', link: '/ru/banking/kassenbuch' },
            ],
          },
          {
            text: 'Контакты, товары и время',
            collapsed: true,
            items: [
              { text: 'Контакты (клиенты и поставщики)', link: '/ru/stammdaten/kontakte' },
              { text: 'Товары, единицы и склад', link: '/ru/stammdaten/artikel-produkte' },
              { text: 'Учет времени и задачи', link: '/ru/stammdaten/zeiterfassung-aufgaben' },
            ],
          },
          {
            text: 'Бухгалтерия и закрытие года',
            collapsed: true,
            items: [
              { text: 'Журнал проводок и счета ГК', link: '/ru/buchhaltung/journal-sachkonten' },
              { text: 'Начальные остатки и закрытие года', link: '/ru/buchhaltung/eroeffnungsbilanzen-jahresabschluss' },
            ],
          },
          {
            text: 'Налоги, ELSTER и экспорт',
            collapsed: false,
            items: [
              { text: 'EÜR и приложение AVEÜR', link: '/ru/steuern/euer-anlage' },
              { text: 'Декларация по НДС (UStVA) и ELSTER', link: '/ru/steuern/ustva-elster' },
              { text: 'Календарь налоговых сроков', link: '/ru/steuern/steuerfristen' },
              { text: 'Экспорт DATEV и налоговый консультант', link: '/ru/steuern/ebilanz-steuerberater' },
            ],
          },
          {
            text: 'Отчеты и контроллинг',
            collapsed: true,
            items: [
              { text: 'Стандартные отчеты (BWA, SuSa, ОПиУ, Баланс)', link: '/ru/berichte/standardberichte' },
              { text: 'Контроллинг и аналитика (16 модулей)', link: '/ru/berichte/analytics-controlling' },
            ],
          },
          {
            text: 'Аккаунт, команда, безопасность и API',
            collapsed: true,
            items: [
              { text: 'Безопасность, 2FA и журнал аудита', link: '/ru/einstellungen/sicherheit-audit' },
              { text: 'Организации, команда и роли', link: '/ru/einstellungen/team-rollen' },
              { text: 'REST API v1, Scalar и вебхуки', link: '/ru/einstellungen/api-webhooks' },
              { text: 'Подписка, Stripe и отмена', link: '/ru/einstellungen/abonnement-einstellungen' },
            ],
          },
          {
            text: 'Общий обзор',
            collapsed: true,
            items: [
              { text: 'План документации и правовой указатель', link: '/ru/dokumentationsplan' },
            ],
          },
        ],
        outline: { label: 'На этой странице', level: [2, 3] },
        docFooter: { prev: 'Предыдущая страница', next: 'Следующая страница' },
        darkModeSwitchLabel: 'Оформление',
        lightModeSwitchTitle: 'Переключить на светлую тему',
        darkModeSwitchTitle: 'Переключить на темную тему',
        sidebarMenuLabel: 'Меню',
        returnToTopLabel: 'Наверх',
        langMenuLabel: 'Сменить язык',
        lastUpdated: { text: 'Последнее обновление' },
        footer: {
          message:
            'Правовое уведомление: данная документация не заменяет индивидуальную налоговую или юридическую консультацию.',
          copyright: '© EÜRwerk – Простая бухгалтерия по стандартам GoBD',
        },
      },
    },
  },
});
