// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.dv9nrgy.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.dv9nrgy.com/","title_tag":"Energetic Healing St. Augustine & Akashic Records | DV9NRGY","meta_description":"Channeled energetic healing, Akashic Record Readings, chakra balancing, angel card guidance, home energy clearings and remote healing services in St. Augustine."},{"page_url":"https://www.dv9nrgy.com/all-service-offerings","title_tag":"Spiritual Healing Sessions & Akashic Records | DV9NRGY","meta_description":"Explore spiritual healing sessions, Akashic Record Readings, chakra balancing, personalized meditation, angel card readings and home energy clearings in St. Augustine."},{"page_url":"https://www.dv9nrgy.com/copy-of-pricing","title_tag":"Energetic Healing Pricing & Remote Sessions | DV9NRGY","meta_description":"View pricing for energetic healing, Akashic Record Readings, chakra balancing, angel card readings, home energy clearings and remote healing services with Reiki Master Nancy."},{"page_url":"https://www.dv9nrgy.com/about","title_tag":"Reiki Master St. Augustine & Healer Nancy Snedaker | DV9NRGY","meta_description":"Meet Reiki Master and intuitive healer Nancy Snedaker in St. Augustine. Offering energetic healing, Akashic Record Readings, personalized meditation and healing transformation."}],"keywords":["Energetic Healing St. Augustine","Akashic Record Readings","Chakra Balancing","Spiritual Healing Sessions","Remote Healing Services","Angel Card Readings","Home Energy Clearings","Personalized Meditation","Reiki Master St. Augustine","Healing Transformation"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.dv9nrgy.com/#localbusiness",
  "name": "DV9NRGY",
  "url": "https://www.dv9nrgy.com/",
  "description": "DV9NRGY offers channeled energetic healing sessions, Akashic Record readings, home and office clearings, guided meditations, and related spiritual services provided by certified Usui Sai Baba Reiki Master & Teacher, Nancy Snedaker, serving clients locally in St. Augustine, FL and remotely worldwide.",
  "image": [
    "https://static.wixstatic.com/media/4f32e9_e85349dda5c7447a9f8a8a3d2d3897ba~mv2.jpg/v1/fill/w_147,h_114,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/4f32e9_e85349dda5c7447a9f8a8a3d2d3897ba~mv2.jpg",
    "https://static.wixstatic.com/media/4f32e9_d6a7e0df97424ddabf166082e11bb040~mv2.jpg/v1/fill/w_147,h_134,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/4f32e9_d6a7e0df97424ddabf166082e11bb040~mv2.jpg",
    "https://static.wixstatic.com/media/4f32e9_c96da85915da4fdb85757aadc750551e~mv2.jpg/v1/fill/w_147,h_115,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/4f32e9_c96da85915da4fdb85757aadc750551e~mv2.jpg"
  ],
  "telephone": "+1-914-414-8225",
  "email": "mailto:dv9nrgy@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "St. Augustine",
    "addressRegion": "FL",
    "addressCountry": "US"
  },
  "areaServed": {
    "@type": "AdministrativeArea",
    "name": "St. Augustine, Florida"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "addressCountry": "US"
  },
  "founder": {
    "@type": "Person",
    "name": "Nancy Snedaker",
    "description": "Certified Usui Sai Baba Reiki Master, Minister, Teacher & Visionary, providing intuitive energetic healing, Akashic Record readings, meditation guidance and energetic clearings locally in St. Augustine, FL and remotely worldwide.",
    "jobTitle": "Intuitive Energetic Healer",
    "image": "https://static.wixstatic.com/media/4f32e9_763e0428875f4f408d77a07e44720317~mv2.jpg/v1/fill/w_123,h_119,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/4f32e9_763e0428875f4f408d77a07e44720317~mv2.jpg",
    "sameAs": [
      "https://www.kylegray.co.uk/certified-practitioners"
    ]
  },
  "foundingDate": "1996",
  "sameAs": [
    "https://www.kylegray.co.uk/certified-practitioners"
  ],
  "priceRange": "$$",
  "telephoneType": "customer service",
  "slogan": "Channeled Energetic Healing Sessions to Restore Balance",
  "serviceArea": {
    "@type": "GeoShape",
    "circle": "29.9012 -81.3124 50"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "DV9NRGY Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Short Energetic Upgrade",
        "description": "Deep energetic clearing, channeled Angelic energy, chakra rebalancing and DNA upgrade. Session is recorded and sent via WhatsApp.",
        "price": "75",
        "priceCurrency": "USD",
        "sku": "short-energetic-upgrade",
        "itemOffered": {
          "@type": "Service",
          "name": "Short Energetic Upgrade",
          "serviceType": "Energetic Healing"
        }
      },
      {
        "@type": "Offer",
        "name": "Energetic Healing Session (up to 3 hours)",
        "description": "Deep clearing, removal of blocks in past lives and the body, crystal therapy, channeled energetic energy with Angelic healing and messages, DNA upgrade and Angel Card reading. Session is recorded and sent via WhatsApp.",
        "price": "150",
        "priceCurrency": "USD",
        "sku": "energetic-healing-session-up-to-3h",
        "itemOffered": {
          "@type": "Service",
          "name": "Energetic Healing Session",
          "serviceType": "Energetic Healing"
        }
      },
      {
        "@type": "Offer",
        "name": "Energetic Healing Session (over 3 hours)",
        "description": "Extended deep energetic clearing and channeled healing session over 3 hours including crystal therapy, Angelic healing, DNA upgrade and Angel Card reading. Session is recorded and sent via WhatsApp.",
        "price": "200",
        "priceCurrency": "USD",
        "sku": "energetic-healing-session-over-3h",
        "itemOffered": {
          "@type": "Service",
          "name": "Extended Energetic Healing Session",
          "serviceType": "Energetic Healing"
        }
      },
      {
        "@type": "Offer",
        "name": "Reiki and Crystal Color Therapy",
        "description": "Channeled Reiki energetic energy with crystals and DNA upgrade. No recording provided.",
        "price": "75",
        "priceCurrency": "USD",
        "sku": "reiki-crystal-color-therapy",
        "itemOffered": {
          "@type": "Service",
          "name": "Reiki and Crystal Color Therapy",
          "serviceType": "Reiki and Crystal Color Therapy"
        }
      },
      {
        "@type": "Offer",
        "name": "House/Office/Surgical Clearing",
        "description": "Local or long distance energetic clearing for homes, offices, or surgical spaces using Usui Sai Baba Reiki symbols, followed by blessing and protection.",
        "price": "100",
        "priceCurrency": "USD",
        "sku": "space-clearing",
        "itemOffered": {
          "@type": "Service",
          "name": "Home & Office Clearings",
          "serviceType": "Space Clearing"
        }
      },
      {
        "@type": "Offer",
        "name": "Akashic Record Reading",
        "description": "Channeled Akashic Record reading including guidance from Masters, Teachers, Angels, and Past Loved Ones with Angel Card reading. Session is recorded and sent via WhatsApp.",
        "price": "150",
        "priceCurrency": "USD",
        "sku": "akashic-record-reading",
        "itemOffered": {
          "@type": "Service",
          "name": "Akashic Record Reading",
          "serviceType": "Akashic Record Reading"
        }
      },
      {
        "@type": "Offer",
        "name": "Akashic Record Reading + Energetic Healing Session",
        "description": "Bundle of one Akashic Record Reading and one Energetic Healing Session.",
        "price": "300",
        "priceCurrency": "USD",
        "sku": "bundle-akashic-healing",
        "itemOffered": {
          "@type": "Service",
          "name": "Akashic Record Reading + Energetic Healing Session",
          "serviceType": "Energy Healing Bundle"
        }
      },
      {
        "@type": "Offer",
        "name": "4 Energetic Healing Sessions",
        "description": "Bundle package of four Energetic Healing Sessions.",
        "price": "500",
        "priceCurrency": "USD",
        "sku": "bundle-4-healing-sessions",
        "itemOffered": {
          "@type": "Service",
          "name": "4 Energetic Healing Sessions",
          "serviceType": "Energetic Healing Package"
        }
      },
      {
        "@type": "Offer",
        "name": "12 Chronic Illness Energetic Healing Sessions",
        "description": "Bundle package of twelve Energetic Healing Sessions focused on chronic illness.",
        "price": "1250",
        "priceCurrency": "USD",
        "sku": "bundle-12-chronic-illness-sessions",
        "itemOffered": {
          "@type": "Service",
          "name": "12 Chronic Illness Energetic Healing Sessions",
          "serviceType": "Energetic Healing Package"
        }
      }
    ]
  },
  "knowsAbout": [
    "Energetic Healing",
    "Usui Sai Baba Reiki",
    "Akashic Record Readings",
    "Home and Office Energy Clearings",
    "Guided Meditation",
    "Crystal Color Therapy",
    "Angel Guide Healing",
    "Angel Card Readings",
    "Long-distance Energy Healing",
    "Channeled Angelic Energy"
  ],
  "review": {
    "@type": "Review",
    "reviewBody": "Nancy has that rarest of gifts: an innate ability for readings and healings. Her ability to sense the aura of a person is especially intriguing. She provides a seasoned interpretation of the readings of her guides and my own, when they come forth. Over the years of working with Nancy, she has given many accurate portrayals of events affecting me and those in my life. I was extremely impressed with Nancy. I would highly recommend her to new clients yet to experience her unique capabilities.",
    "author": {
      "@type": "Person",
      "name": "Fran"
    },
    "reviewRating": {
      "@type": "Rating",
      "bestRating": "5",
      "worstRating": "1",
      "ratingValue": "5"
    }
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "reviewCount": "1"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
