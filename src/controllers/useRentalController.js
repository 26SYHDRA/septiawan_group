import { useState, useMemo, useEffect } from "react";
import { companyInfo, translations } from "../models/fleetModel";

export function useRentalController() {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem("sg_lang");
      return saved === "en" ? "en" : "id";
    } catch {
      return "id";
    }
  });

  const setLang = (nextLang) => {
    setLangState(nextLang);
    try {
      localStorage.setItem("sg_lang", nextLang);
    } catch {
      // Ignore storage restrictions
    }
    setProjectCategory("ALL");
    setGalleryAlbum("ALL");
    setActiveProject(null);
    setActiveGalleryItem(null);
    setActiveArticle(null);
  };

  const t = translations[lang];

  // Hero slider state
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  useEffect(() => {
    if (heroPaused) return;
    const timer = setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % t.heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [heroPaused, t.heroSlides.length]);

  // Projects state ("ALL" sentinel stays stable across ID/EN switches)
  const [projectCategory, setProjectCategory] = useState("ALL");
  const [activeProject, setActiveProject] = useState(null);

  // Gallery state
  const [galleryAlbum, setGalleryAlbum] = useState("ALL");
  const [activeGalleryItem, setActiveGalleryItem] = useState(null);

  // News reader state
  const [activeArticle, setActiveArticle] = useState(null);

  // Search modal state
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // RFQ / Contact form state
  const [rfqForm, setRfqForm] = useState({
    companyName: "",
    picName: "",
    phone: "",
    serviceType: "",
    location: "",
    startDate: "",
    notes: "",
  });

  const navLinks = useMemo(
    () => [
      { label: t.nav.home, href: "#home" },
      { label: t.nav.about, href: "#tentang" },
      { label: t.nav.projects, href: "#project" },
      { label: t.nav.partners, href: "#mitra" },
      { label: t.nav.gallery, href: "#galeri" },
      {
        label: t.nav.services,
        href: "#layanan",
        children: [
          {
            label: t.nav.serviceMining,
            href: "#layanan",
            desc: t.nav.serviceMiningDesc,
          },
          {
            label: t.nav.serviceRental,
            href: "#unit-sewa",
            desc: t.nav.serviceRentalDesc,
          },
        ],
      },
      { label: t.nav.news, href: "#berita" },
      { label: t.nav.contact, href: "#contact" },
    ],
    [t]
  );

  const filteredProjects = useMemo(() => {
    if (projectCategory === "ALL") return t.projects.items;
    return t.projects.items.filter((item) => item.category === projectCategory);
  }, [projectCategory, t.projects.items]);

  const filteredGallery = useMemo(() => {
    if (galleryAlbum === "ALL") return t.gallery.items;
    return t.gallery.items.filter((item) => item.album === galleryAlbum);
  }, [galleryAlbum, t.gallery.items]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results = [];

    if (
      `${companyInfo.name} ${companyInfo.tagline} ${t.about.desc}`.toLowerCase().includes(q)
    ) {
      results.push({
        type: t.search.types.company,
        title: companyInfo.shortName,
        desc: companyInfo.address,
        href: "#tentang",
      });
    }
    t.about.subsidiaries.forEach((s) => {
      if (`${s.name} ${s.sector} ${s.desc}`.toLowerCase().includes(q)) {
        results.push({
          type: t.search.types.company,
          title: s.name,
          desc: s.sector,
          href: "#tentang",
        });
      }
    });
    t.services.items.forEach((s) => {
      if (`${s.title} ${s.subtitle} ${s.description}`.toLowerCase().includes(q)) {
        results.push({
          type: t.search.types.service,
          title: s.title,
          desc: s.entity,
          href: s.ctaHref,
        });
      }
    });
    t.projects.items.forEach((p) => {
      if (`${p.title} ${p.location} ${p.entity} ${p.summary}`.toLowerCase().includes(q)) {
        results.push({
          type: t.search.types.project,
          title: p.title,
          desc: p.location,
          href: "#project",
        });
      }
    });
    t.news.items.forEach((n) => {
      if (`${n.title} ${n.category} ${n.excerpt}`.toLowerCase().includes(q)) {
        results.push({
          type: t.search.types.news,
          title: n.title,
          desc: n.date,
          href: "#berita",
        });
      }
    });
    return results;
  }, [searchQuery, t]);

  const handleRfqChange = (e) => {
    const { name, value } = e.target;
    setRfqForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRfqSubmit = (e) => {
    e.preventDefault();
    const chosenService = rfqForm.serviceType || t.contact.fields.serviceOptions[0];
    const text =
      lang === "en"
        ? `*RFQ FORM - ${companyInfo.name}*\n\n• Company: ${rfqForm.companyName}\n• PIC Name: ${rfqForm.picName}\n• Phone/WA: ${rfqForm.phone}\n• Service: ${chosenService}\n• Site Location: ${rfqForm.location}\n• Est. Start Date: ${rfqForm.startDate || "TBD"}\n• Notes: ${rfqForm.notes || "-"}`
        : `*FORMULIR RFQ - ${companyInfo.name}*\n\n• Perusahaan: ${rfqForm.companyName}\n• Nama PIC: ${rfqForm.picName}\n• No. WA/Telp: ${rfqForm.phone}\n• Kebutuhan Layanan: ${chosenService}\n• Lokasi Site: ${rfqForm.location}\n• Estimasi Mulai: ${rfqForm.startDate || "Menyesuaikan"}\n• Catatan: ${rfqForm.notes || "-"}`;
    window.open(`https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  };

  const directWaLink = `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(
    t.contact.waIntro
  )}`;

  return {
    companyInfo,
    lang,
    setLang,
    t,
    navLinks,
    activeSlideIndex,
    setActiveSlideIndex,
    setHeroPaused,
    projectCategory,
    setProjectCategory,
    filteredProjects,
    activeProject,
    setActiveProject,
    galleryAlbum,
    setGalleryAlbum,
    filteredGallery,
    activeGalleryItem,
    setActiveGalleryItem,
    activeArticle,
    setActiveArticle,
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
    searchResults,
    rfqForm,
    handleRfqChange,
    handleRfqSubmit,
    directWaLink,
  };
}
