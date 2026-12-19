import { ArrowLeft, ArrowRight, ArrowUpRight, Minus, Plus } from "lucide-react";
import { business } from "../content/site";
import { readBlockCopy, type LandingBlock } from "../lib/helpers";
import { createContext, type ReactNode } from "react";

export const VehicleContext = createContext<{
  active: number;
  expanded: boolean;
  select: (index: number, expanded?: boolean) => void;
}>({ active: 0, expanded: true, select: () => {} });

export function Title({ block }: { block: LandingBlock }) {
  const { headA, headB } = readBlockCopy(block);
  return <h2>{headA}{headB && <> <br />{headB}</>}</h2>;
}

export function MapsLink({ children, className = "text-link" }: { children: ReactNode; className?: string }) {
  return (
    <a href={business.maps} className={className} target="_blank" rel="noopener noreferrer">
      {children} <ArrowUpRight size={19} aria-hidden />
    </a>
  );
}

export function Disclosure({ id, label, expanded, onToggle, children }: {
  id: string;
  label: ReactNode;
  expanded: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="disclosure">
      <h3>
        <button type="button" aria-expanded={expanded} aria-controls={id} onClick={onToggle}>
          {label}
          {expanded ? <Minus aria-hidden /> : <Plus aria-hidden />}
        </button>
      </h3>
      <div className="fold" id={id} inert={!expanded}>
        <div>{children}</div>
      </div>
    </div>
  );
}

export function Arrows({ move, item }: { move: (step: number) => void; item: string }) {
  return (
    <div className="arrows" onKeyDown={event => {
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    }}>
      <button type="button" aria-label={item + " sebelumnya"} onClick={() => move(-1)}><ArrowLeft /></button>
      <button type="button" aria-label={item + " berikutnya"} onClick={() => move(1)}><ArrowRight /></button>
    </div>
  );
}
