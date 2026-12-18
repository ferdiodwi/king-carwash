import { tr, type Locale } from "./i18n";

export type { Locale };

export type LandingItem = {
  id?: string;
  title?: unknown;
  description?: unknown;
  icon?: unknown;
  image_url?: unknown;
  order?: number;
  extra?: Record<string, unknown> | null;
};

export type LandingBlock = {
  id?: string;
  title?: unknown;
  subtitle?: unknown;
  description?: unknown;
  image_url?: unknown;
  icon?: unknown;
  order?: number;
  extra?: Record<string, unknown> | null;
  items?: LandingItem[];
};

export type LandingSection = {
  id?: string;
  type?: string;
  order?: number;
  is_active?: boolean;
  blocks?: LandingBlock[];
};

export type LandingPage = {
  id?: string;
  title?: string;
  slug?: string;
  order?: number;
  is_home?: boolean;
  meta_title?: string;
  meta_description?: string;
  sections?: LandingSection[];
};

export type LandingPayload = {
  name?: string;
  slug?: string;
  description?: string;
  preview_image_url?: string | null;
  category?: string;
  pages?: LandingPage[];
};

export type SectionComponentProps = {
  section?: LandingSection;
  block: LandingBlock;
};

function normalizeAssetUrl(raw: string): string {
  const trimmed = raw.trim();
  if (/^\/https?:\/\//i.test(trimmed)) return trimmed.slice(1);
  if (/^(https?:\/\/|data:|blob:|\/)/i.test(trimmed)) return trimmed;
  return `/${trimmed.replace(/^\.\//, "")}`;
}

/** Normalize relative public asset paths while preserving remote HTTPS and rooted URLs. */
export function cleanAsset(url?: unknown, fallback = ""): string {
  if (typeof url === "string" && url.trim().length > 0) {
    return normalizeAssetUrl(url);
  }
  return fallback.trim().length > 0 ? normalizeAssetUrl(fallback) : "";
}

export function sortedItems(items: LandingItem[] = []): LandingItem[] {
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function sortedBlocks(blocks: LandingBlock[] = []): LandingBlock[] {
  return [...blocks].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function isMainBlock(block: LandingBlock | undefined): boolean {
  return (block?.order ?? 0) === 0;
}

export function childBlocks(section: LandingSection | undefined): LandingBlock[] {
  return sortedBlocks(section?.blocks).filter((b) => (b.order ?? 0) > 0);
}

export function blockRenderKey(pageIdx: number, sectionIdx: number, blockIdx: number): string {
  return `${pageIdx}-${sectionIdx}-${blockIdx}`;
}

export function formatIDR(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function sanitizePhone(phone: string): string {
  return phone.replace(/[^0-9]/g, "");
}

export function buildTextWhatsAppUrl(phone: string, text: string): string {
  const cleanPhone = sanitizePhone(phone);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}

export function readBlockCopy(block: LandingBlock | undefined, locale: Locale = "id") {
  return {
    isEn: locale === "en",
    headA: tr(typeof block?.title === "string" ? block.title : "", locale),
    headB: tr(typeof block?.subtitle === "string" ? block.subtitle : "", locale),
    bodyCopy: tr(typeof block?.description === "string" ? block.description : "", locale),
    badgeIcon: tr(typeof block?.icon === "string" ? block.icon : "", locale),
  };
}

export function readItemCopy(item: LandingItem | undefined, locale: Locale = "id") {
  return {
    isEn: locale === "en",
    labelText: tr(typeof item?.title === "string" ? item.title : "", locale),
    bodyCopy: tr(typeof item?.description === "string" ? item.description : "", locale),
    metaTag: tr(typeof item?.icon === "string" ? item.icon : "", locale),
  };
}

export function isArrowNextKey(key: string): boolean {
  return key === "ArrowRight";
}

export function isArrowPrevKey(key: string): boolean {
  return key === "ArrowLeft";
}

export function isEscapeKey(key: string): boolean {
  return key === "Escape";
}

export function lockDocumentScroll(active: boolean): () => void {
  if (typeof document === "undefined" || !active) return () => {};
  const previous = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  return () => {
    document.body.style.overflow = previous;
  };
}

export function attachKeydown(handler: (key: string) => void): () => void {
  if (typeof window === "undefined") return () => {};
  const listener = (event: KeyboardEvent) => handler(event.key);
  window.addEventListener("keydown", listener);
  return () => window.removeEventListener("keydown", listener);
}

export function attachWindowScroll(
  threshold: number,
  onChange: (scrolled: boolean) => void,
): () => void {
  if (typeof window === "undefined") return () => {};
  const update = () => onChange(window.scrollY > threshold);
  update();
  window.addEventListener("scroll", update, { passive: true });
  return () => window.removeEventListener("scroll", update);
}

export function openExternalUrl(url: string): void {
  if (typeof window === "undefined") return;
  window.open(url, "_blank", "noopener,noreferrer");
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
    return false;
  }
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
