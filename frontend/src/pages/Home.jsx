import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FaFire, FaStar, FaArrowRight, FaShieldAlt,
  FaTruck, FaUndo, FaHeadset, FaBolt,
} from "react-icons/fa";
import api from "../services/api";

import HeroBanner from "../components/HeroBanner";
import ProductCard from "../components/ProductCard";

import "../styles/home.css";

/* ── Category config ───────────────────────────────────── */
const CATEGORIES = [
  { label: "Smartphones", to: "/category/Smartphones", icon: "📱", bg: "#EBF5FF" },
  { label: "Laptops", to: "/category/Laptops", icon: "💻", bg: "#F0FDF4" },
  { label: "Tablets", to: "/category/Tablets", icon: "📲", bg: "#FFF7ED" },
  { label: "Accessories", to: "/category/Accessories", icon: "🎧", bg: "#F5F3FF" },
  { label: "Smartwatches", to: "/category/Smartwatches", icon: "⌚", bg: "#FFF1F2" },
  { label: "Cameras", to: "/category/Cameras", icon: "📷", bg: "#ECFDF5" },
  { label: "Headphones", to: "/category/Headphones", icon: "🎧", bg: "#EFF6FF" },
  { label: "Gaming", to: "/category/Gaming", icon: "🎮", bg: "#FDF4FF" },
  { label: "Televisions", to: "/category/Televisions", icon: "📺", bg: "#FFFBEB" },
  { label: "Speakers", to: "/category/Speakers", icon: "🔊", bg: "#F0FDF4" },
];

/* ── Why Shop With Us ──────────────────────────────────── */
const WHY_ITEMS = [
  { icon: <FaTruck />, title: "Free Shipping", desc: "On all orders over ETB 5,000", color: "#1A56DB" },
  { icon: <FaShieldAlt />, title: "Secure Payment", desc: "100% secure & encrypted", color: "#057A55" },
  { icon: <FaUndo />, title: "30-Day Returns", desc: "Hassle-free return policy", color: "#FF5A1F" },
  { icon: <FaHeadset />, title: "24/7 Support", desc: "Dedicated customer service", color: "#7C3AED" },
];

const Home = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const justRegistered = location.state?.registered === true;

  const [featured, setFeatured] = useState([]);
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showBanner, setShowBanner] = useState(justRegistered);

  useEffect(() => {
    Promise.all([
      api.get("/products?limit=12&sort=newest"),
      api.get("/products?limit=6&sort=priceDesc"),
    ])
      .then(([featRes, dealRes]) => {
        setFeatured(featRes.data.products || []);
        setDeals(dealRes.data.products || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!showBanner) return;
    const t = setTimeout(() => setShowBanner(false), 5000);
    return () => clearTimeout(t);
  }, [showBanner]);

  return (
    <div className="home-page">

      {/* Registration success banner */}
      {showBanner && (
        <div className="home-success-banner" role="status">
          <span>🎉 {t("auth.joinUs")}</span>
          <button
            type="button"
            className="home-success-close"
            onClick={() => setShowBanner(false)}
            aria-label={t("common.close")}
          >×</button>
        </div>
      )}

      {/* Hero + features strip */}
      <HeroBanner />

      {/* ── Shop by Category ── */}
      <section className="home-section home-categories-section">
        <div className="home-inner">
          <div className="home-section-header">
            <div className="home-section-title">
              <span className="home-section-pill">Browse</span>
              <h2>Shop by Category</h2>
            </div>
            <Link to="/products" className="home-view-all">
              All Categories <FaArrowRight size={11} />
            </Link>
          </div>
          <div className="home-categories-grid">
            {CATEGORIES.map((cat) => (
              <Link key={cat.label} to={cat.to} className="home-cat-card" style={{ "--cat-bg": cat.bg }}>
                <div className="home-cat-icon">{cat.icon}</div>
                <span className="home-cat-label">{cat.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Hot Deals ── */}
      <section className="home-section home-deals-section">
        <div className="home-inner">
          <div className="home-section-header">
            <div className="home-section-title">
              <span className="home-section-pill home-section-pill--deals">
                <FaFire size={11} /> Hot Deals
              </span>
              <h2>Today's Best Deals</h2>
              <p>Limited time offers on top products</p>
            </div>
            <Link to="/products?sort=priceDesc" className="home-view-all">
              View All Deals <FaArrowRight size={11} />
            </Link>
          </div>

          {loading ? (
            <div className="home-skeleton-grid">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="home-skeleton-card" />
              ))}
            </div>
          ) : deals.length === 0 ? (
            <div className="ts-empty">
              <span className="ts-empty-icon">🔥</span>
              <h3>No deals right now</h3>
            </div>
          ) : (
            <div className="featured-grid">
              {deals.map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="home-section home-featured-section">
        <div className="home-inner">
          <div className="home-section-header">
            <div className="home-section-title">
              <span className="home-section-pill home-section-pill--featured">
                <FaStar size={11} /> Featured
              </span>
              <h2>{t("product.featuredProducts")}</h2>
              <p>Handpicked products just for you</p>
            </div>
            <Link to="/products" className="home-view-all">
              {t("product.viewAll")} <FaArrowRight size={11} />
            </Link>
          </div>

          {loading ? (
            <div className="home-skeleton-grid">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="home-skeleton-card" />
              ))}
            </div>
          ) : featured.length === 0 ? (
            <div className="ts-empty">
              <span className="ts-empty-icon">📦</span>
              <h3>{t("product.noProducts")}</h3>
            </div>
          ) : (
            <div className="featured-grid">
              {featured.map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* ── Why Shop With Us ── */}
      <section className="home-section home-why-section">
        <div className="home-inner">
          <div className="home-section-header home-section-header--center">
            <div className="home-section-title">
              <span className="home-section-pill">Our Promise</span>
              <h2>Why Shop With Us</h2>
              <p>We're committed to giving you the best shopping experience</p>
            </div>
          </div>
          <div className="home-why-grid">
            {WHY_ITEMS.map((item) => (
              <div key={item.title} className="home-why-card" style={{ "--why-color": item.color }}>
                <div className="home-why-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Promo Banner Strip ── */}
      <section className="home-promo-strip">
        <div className="home-inner">
          <div className="home-promo-card home-promo-card--blue">
            <div className="home-promo-text">
              <FaBolt className="home-promo-icon" />
              <div>
                <h3>New Arrivals Every Week</h3>
                <p>Be the first to get the latest tech products</p>
              </div>
            </div>
            <Link to="/products?sort=newest" className="home-promo-btn">
              Shop Now <FaArrowRight size={12} />
            </Link>
          </div>
          <div className="home-promo-card home-promo-card--orange">
            <div className="home-promo-text">
              <FaFire className="home-promo-icon" />
              <div>
                <h3>Free Shipping Over ETB 5,000</h3>
                <p>Fast & reliable delivery across Ethiopia</p>
              </div>
            </div>
            <Link to="/products" className="home-promo-btn">
              Browse Products <FaArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
