import React from "react";
import { useRentalController } from "./controllers/useRentalController";
import Navbar from "./views/Navbar";
import Hero from "./views/Hero";
import About from "./views/About";
import Services from "./views/Services";
import SafetyHSE from "./views/SafetyHSE";
import Coverage from "./views/Coverage";
import Projects from "./views/Projects";
import Partners from "./views/Partners";
import Gallery from "./views/Gallery";
import News from "./views/News";
import RfqForm from "./views/RfqForm";
import Footer from "./views/Footer";
import SearchModal from "./views/SearchModal";

export default function App() {
  const c = useRentalController();

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 font-sans">
      <Navbar
        companyInfo={c.companyInfo}
        navLinks={c.navLinks}
        t={c.t}
        lang={c.lang}
        setLang={c.setLang}
        onOpenSearch={() => c.setSearchOpen(true)}
      />

      <main>
        <Hero
          companyInfo={c.companyInfo}
          slides={c.t.heroSlides}
          activeSlideIndex={c.activeSlideIndex}
          setActiveSlideIndex={c.setActiveSlideIndex}
          setHeroPaused={c.setHeroPaused}
        />

        <About about={c.t.about} />

        <Services services={c.t.services} directWaLink={c.directWaLink} />

        <SafetyHSE hse={c.t.hse} />

        <Coverage coverage={c.t.coverage} />

        <Projects
          projects={c.t.projects}
          filteredProjects={c.filteredProjects}
          projectCategory={c.projectCategory}
          setProjectCategory={c.setProjectCategory}
          activeProject={c.activeProject}
          setActiveProject={c.setActiveProject}
        />

        <Partners partners={c.t.partners} />

        <Gallery
          gallery={c.t.gallery}
          filteredGallery={c.filteredGallery}
          galleryAlbum={c.galleryAlbum}
          setGalleryAlbum={c.setGalleryAlbum}
          activeGalleryItem={c.activeGalleryItem}
          setActiveGalleryItem={c.setActiveGalleryItem}
        />

        <News
          news={c.t.news}
          activeArticle={c.activeArticle}
          setActiveArticle={c.setActiveArticle}
        />

        <RfqForm
          companyInfo={c.companyInfo}
          contact={c.t.contact}
          operatingHours={c.t.operatingHours}
          rfqForm={c.rfqForm}
          handleRfqChange={c.handleRfqChange}
          handleRfqSubmit={c.handleRfqSubmit}
        />
      </main>

      <Footer
        companyInfo={c.companyInfo}
        navLinks={c.navLinks}
        subsidiaries={c.t.about.subsidiaries}
        footer={c.t.footer}
        directWaLink={c.directWaLink}
      />

      <SearchModal
        isOpen={c.searchOpen}
        onClose={() => c.setSearchOpen(false)}
        search={c.t.search}
        searchQuery={c.searchQuery}
        setSearchQuery={c.setSearchQuery}
        searchResults={c.searchResults}
      />
    </div>
  );
}
