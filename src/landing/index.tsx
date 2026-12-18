"use client";

import { useRef, type ComponentType } from "react";
import "./styles.css";
import { site } from "./content/site";
import { Navigation } from "./components/navigation";
import { Hero } from "./components/hero";
import { Services, Gallery, Location } from "./components/sections";
import { usePageMotion } from "./gsap/use-page-motion";
import {
  blockRenderKey,
  sortedBlocks,
  type SectionComponentProps,
} from "./lib/helpers";

const views: Record<string, ComponentType<SectionComponentProps>> = {
  hero: Hero,
  services: Services,
  gallery: Gallery,
  location: Location,
};

export function Landing() {
  const rootRef = useRef<HTMLElement>(null);
  usePageMotion(rootRef);

  const pages = [...(site.pages ?? [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <main ref={rootRef} id="main-content" tabIndex={-1} className="landing focus:outline-none">
      <Navigation />
      {pages.map((page, pIdx) =>
        [...(page.sections ?? [])]
          .filter((section) => section.is_active !== false)
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
          .map((section, sIdx) => {
            const View = section.type ? views[section.type] : undefined;
            if (!View) return null;
            return sortedBlocks(section.blocks).map((block, bIdx) => (
              <View
                key={blockRenderKey(pIdx, sIdx, bIdx)}
                section={section}
                block={block}
              />
            ));
          }),
      )}
    </main>
  );
}

export default Landing;
