"use client";

import { useRef, useState, type ComponentType } from "react";
import "./styles.css";
import { site } from "./content/site";
import { Navigation } from "./components/navigation";
import { Hero } from "./components/hero";
import { About, FAQ, Footer, Location, Pricing, Process, Services } from "./components/sections";
import { VehicleContext } from "./components/ui";
import { Comparison, Gallery, Reviews } from "./components/media";
import { usePageMotion } from "./gsap/use-page-motion";
import { sortedBlocks, type SectionComponentProps } from "./lib/helpers";

const views: Record<string, ComponentType<SectionComponentProps>> = {
  hero: Hero,
  services: Services,
  about: About,
  comparison: Comparison,
  pricing: Pricing,
  process: Process,
  gallery: Gallery,
  reviews: Reviews,
  faq: FAQ,
  location: Location,
};

export function Landing() {
  const rootRef = useRef<HTMLElement>(null);
  const [selection, setSelection] = useState({ active: 0, expanded: true });
  function select(active: number, expanded = true) {
    setSelection({ active, expanded });
  }

  usePageMotion(rootRef);

  const sections = site.pages?.find(page => page.is_home)?.sections ?? [];
  return (
    <>
      <Navigation />
      <main ref={rootRef} id="main-content">
        <VehicleContext.Provider value={{ ...selection, select }}>
          {sections.filter(s => s.is_active !== false)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
            .map(section => {
              const View = section.type && views[section.type];
              return View && sortedBlocks(section.blocks).map((block, idx) => (
                <View key={`${section.type}-${idx}`} section={section} block={block} />
              ));
            })}
        </VehicleContext.Provider>
      </main>
      <Footer />
    </>
  );
}

export default Landing;
