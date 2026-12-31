
import React, { useState } from "react";
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  ChevronLeft,
  Instagram,
  Facebook,
  Sparkles,
  Crown
} from "lucide-react";

export default function App() {
  const [language, setLanguage] = useState("ar");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartCount] = useState(0);

  const isArabic = language === "ar";

  const content = {
    ar: {
      home: "الرئيسية",
      perfumes: "العطور",
      men: "عطور رجالية",
      women: "عطور نسائية",
      offers: "العروض",
      search: "ابحث عن عطرك...",
      heroTitle: "اكتشف عالم",
      heroGold: "الفخامة",
      heroDesc: "عطور استثنائية تترك انطباعاً لا يُنسى",
      shop: "اكتشف مجموعتنا",
      featured: "مختاراتنا الفاخرة",
      featuredDesc: "اكتشف تشكيلة مميزة من أرقى العطور",
      categories: "تسوق حسب الفئة",
      menTitle: "عطور رجالية",
      womenTitle: "عطور نسائية",
      unisexTitle: "عطور للجنسين",
      new: "وصل حديثاً",
      all: "عرض الكل",
      footer: "الفخامة تبدأ من عطرك",
      cart: "السلة"
    },
    fr: {
      home: "Accueil",
      perfumes: "Parfums",
      men: "Parfums Homme",
      women: "Parfums Femme",
      offers: "Promotions",
      search: "Rechercher votre parfum...",
      heroTitle: "Découvrez le monde",
      heroGold: "du luxe",
      heroDesc: "Des parfums exceptionnels qui marquent les esprits",
      shop: "Découvrir notre collection",
      featured: "Notre sélection de luxe",
      featuredDesc: "Découvrez notre collection de parfums raffinés",
      categories: "Acheter par catégorie",
      menTitle: "Parfums Homme",
      womenTitle: "Parfums Femme",
      unisexTitle: "Parfums Unisexes",
      new: "Nouveautés",
      all: "Voir tout",
      footer: "Le luxe commence par votre parfum",
      cart: "Panier"
    }
  };

  const t = content[language];

  const categories = [
    {
      title: t.menTitle,
      image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700"
    },
    {
      title: t.womenTitle,
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=700"
    },
    {
      title: t.unisexTitle,
      image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700"
    }
  ];

  return (
    <div className="store" dir={isArabic ? "rtl" : "ltr"}>

      {/* Top announcement */}
      <div className="announcement">
        <Sparkles size={14} />
        <span>
          {isArabic
            ? "مرحباً بك في عالم Fragrance by Ali aziz"
            : "Bienvenue chez Fragrance by Ali aziz"}
        </span>
      </div>

      {/* Header */}
      <header className="header">

        <button
          className="icon-button mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <a href="#" className="logo">
          <span className="logo-main">FRAGRANCE</span>
          <span className="logo-sub">BY ALI AZIZ</span>
        </a>

        <nav className={menuOpen ? "nav active" : "nav"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>{t.home}</a>
          <a href="#categories" onClick={() => setMenuOpen(false)}>{t.perfumes}</a>
          <a href="#categories" onClick={() => setMenuOpen(false)}>{t.men}</a>
          <a href="#categories" onClick={() => setMenuOpen(false)}>{t.women}</a>
          <a href="#featured" onClick={() => setMenuOpen(false)}>{t.offers}</a>
        </nav>

        <div className="header-actions">

          <button
            className="icon-button"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Search"
          >
            <Search />
          </button>

          <button className="icon-button cart-button" aria-label="Shopping cart">
            <ShoppingBag />
            <span className="cart-count">{cartCount}</span>
          </button>

          <button
            className="language-button"
            onClick={() => setLanguage(isArabic ? "fr" : "ar")}
          >
            {isArabic ? "FR" : "ع"}
          </button>

        </div>
      </header>

      {searchOpen && (
        <div className="search-box">
          <input placeholder={t.search} autoFocus />
          <button onClick={() => setSearchOpen(false)}>
            <X size={20} />
          </button>
        </div>
      )}

      {/* Hero */}
      <main>
        <section className="hero" id="home">

          <div className="hero-overlay"></div>

          <div className="hero-content">

            <span className="hero-label">
              <Crown size={16} />
              LUXURY PERFUMES
            </span>

            <h1>
              {t.heroTitle}
              <br />
              <span>{t.heroGold}</span>
            </h1>

            <p>{t.heroDesc}</p>

            <a href="#categories" className="gold-button">
              {t.shop}
              <ChevronLeft size={18} />
            </a>

          </div>

          <div className="hero-bottom">
            <span>FRAGRANCE BY ALI AZIZ</span>
            <span>01 — LUXURY COLLECTION</span>
          </div>

        </section>

        {/* Categories */}
        <section className="section categories-section" id="categories">

          <div className="section-heading">
            <span className="section-label">OUR COLLECTION</span>
            <h2>{t.categories}</h2>
            <p>
              {isArabic
                ? "عالم من الروائح الاستثنائية ينتظرك"
                : "Un univers de senteurs exceptionnelles vous attend"}
            </p>
          </div>

          <div className="categories-grid">

            {categories.map((category, index) => (
              <a
                href="#featured"
                className="category-card"
                key={index}
              >
                <img src={category.image} alt={category.title} />
                <div className="category-overlay"></div>

                <div className="category-info">
                  <h3>{category.title}</h3>
                  <span>
                    {t.all}
                    <ChevronLeft size={16} />
                  </span>
                </div>
              </a>
            ))}

          </div>

        </section>

        {/* Featured */}
        <section className="section featured-section" id="featured">

          <div className="section-heading">
            <span className="section-label">EXCLUSIVE SELECTION</span>
            <h2>{t.featured}</h2>
            <p>{t.featuredDesc}</p>
          </div>

          <div className="empty-products">
            <ShoppingBag size={38} />
            <h3>
              {isArabic
                ? "قريباً ستكتشف مجموعتنا"
                : "Notre collection arrive bientôt"}
            </h3>
            <p>
              {isArabic
                ? "نعمل على تجهيز أرقى العطور من أجلك"
                : "Nous préparons les meilleurs parfums pour vous"}
            </p>
          </div>

        </section>

        {/* Brand statement */}
        <section className="brand-section">
          <span className="brand-symbol">✦</span>
          <h2>FRAGRANCE BY ALI AZIZ</h2>
          <p>{t.footer}</p>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer">

        <div className="footer-brand">
          <span>FRAGRANCE</span>
          <small>BY ALI AZIZ</small>
        </div>

        <p>
          {isArabic
            ? "عالم العطور الفاخرة"
            : "L'univers des parfums de luxe"}
        </p>

        <div className="social-links">
          <a href="#" aria-label="Instagram"><Instagram /></a>
          <a href="#" aria-label="Facebook"><Facebook /></a>
        </div>

        <div className="copyright">
          © 2026 FRAGRANCE BY ALI AZIZ
        </div>

      </footer>

    </div>
  );
}
