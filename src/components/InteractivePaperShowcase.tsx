import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface PaperCardData {
  id: string;
  eyebrow: string;
  date: string;
  headline: string;
  credits: string[];
  stampTitle: string;
  stampDetail: string;
  footerTag: string;
}

const SHOWCASE_CARDS: PaperCardData[] = [
  {
    id: 'cloud-cert',
    eyebrow: 'Cloud Certification.',
    date: 'AWS SAA-C03',
    headline: 'aws.certified',
    credits: [
      'By Toka Nani',
      'Amazon Web Services',
      'Solutions Architect',
      'Cloud & Resilience',
    ],
    stampTitle: 'Verified Cloud Architecture',
    stampDetail: 'Active industry certification validating production AWS design, security, and cost optimization.',
    footerTag: 'tn. cloud',
  },
  {
    id: 'oss-impact',
    eyebrow: 'Open Source.',
    date: 'Dapr & OpenVINO',
    headline: 'dapr.contrib',
    credits: [
      'By Toka Nani',
      'dapr/dapr · dapr-agents',
      'dotnet-sdk · python-sdk',
      'openvinotoolkit/openvino',
    ],
    stampTitle: 'Upstream OSS Contributions',
    stampDetail: 'Merged runtime fixes, SDK enhancements, observability spans, and workflow documentation.',
    footerTag: 'tn. opensource',
  },
  {
    id: 'featured-lead',
    eyebrow: 'Featured Program.',
    date: 'Google Gemini',
    headline: 'gemini.lead',
    credits: [
      'By Toka Nani',
      'Google Student Ambassador',
      '13+ Hackathons',
      '8 Live AI Systems',
    ],
    stampTitle: 'Campus & Builder Leadership',
    stampDetail: 'Leading campus AI workshops, shipping TokenFlow AI & BiasGuard AI on Google Cloud.',
    footerTag: 'tn. leadership',
  },
];

interface CurvedPaperCardProps {
  card: PaperCardData;
  reducedMotion: boolean;
}

const CurvedPaperCard: React.FC<CurvedPaperCardProps> = ({ card, reducedMotion }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; y: number; rotX: number; rotY: number } | null>(null);

  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [lightPos, setLightPos] = useState({ x: 50, y: 35 });
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      rotX: rotation.x,
      rotY: rotation.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      setLightPos({
        x: Math.max(0, Math.min(100, px)),
        y: Math.max(0, Math.min(100, py)),
      });
    }

    if (reducedMotion || !isDragging || !dragStartRef.current) return;

    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const nextY = Math.max(-28, Math.min(28, dragStartRef.current.rotY + dx * 0.24));
    const nextX = Math.max(-22, Math.min(22, dragStartRef.current.rotX - dy * 0.22));
    setRotation({ x: nextX, y: nextY });
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
    dragStartRef.current = null;
    setRotation({ x: 0, y: 0 });
  };

  const transform = reducedMotion
    ? 'none'
    : `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) translateZ(${isDragging ? 22 : isHovered ? 10 : 0}px) scale(${isDragging ? 1.02 : 1})`;

  return (
    <div style={{ perspective: '1400px' }} className="w-full">
      <div
        ref={cardRef}
        role="region"
        aria-label={`${card.eyebrow} ${card.headline}`}
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUpOrCancel}
        onPointerCancel={handlePointerUpOrCancel}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => {
          setIsHovered(false);
          if (!isDragging) setRotation({ x: 0, y: 0 });
        }}
        onKeyDown={(e) => {
          if (reducedMotion) return;
          if (e.key === 'ArrowLeft') setRotation(r => ({ ...r, y: Math.max(-22, r.y - 8) }));
          if (e.key === 'ArrowRight') setRotation(r => ({ ...r, y: Math.min(22, r.y + 8) }));
          if (e.key === 'ArrowUp') setRotation(r => ({ ...r, x: Math.min(18, r.x + 8) }));
          if (e.key === 'ArrowDown') setRotation(r => ({ ...r, x: Math.max(-18, r.x - 8) }));
          if (e.key === 'Escape') setRotation({ x: 0, y: 0 });
        }}
        style={{
          transform,
          transformStyle: 'preserve-3d',
          transition: isDragging
            ? 'none'
            : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 300ms ease',
          touchAction: 'none',
          background: `
            linear-gradient(
              112deg,
              color-mix(in srgb, var(--forest-deep) 92%, black) 0%,
              var(--forest) 42%,
              color-mix(in srgb, var(--forest-deep) 96%, black) 100%
            )
          `,
          boxShadow: isDragging
            ? '0 34px 75px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(248, 244, 235, 0.14)'
            : '0 24px 55px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(248, 244, 235, 0.1)',
        }}
        className={`relative flex min-h-[390px] select-none flex-col justify-between overflow-hidden rounded-[6px] border border-[rgba(248,244,235,0.12)] p-7 text-[var(--on-forest)] sm:min-h-[420px] sm:p-8 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Subtle curved paper fold highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(248,244,235,0.06) 0%, rgba(248,244,235,0.0) 22%, rgba(0,0,0,0.16) 62%, rgba(248,244,235,0.05) 100%)',
          }}
        />

        {/* Hover specular light ("HOVER TO LIGHT IT") */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: isHovered || isDragging ? 1 : 0.35,
            background: `radial-gradient(380px circle at ${lightPos.x}% ${lightPos.y}%, rgba(210, 165, 126, 0.18), rgba(248, 244, 235, 0.06) 35%, transparent 72%)`,
          }}
        />

        {/* Top content */}
        <div className="relative z-10">
          <div className="font-serif text-lg font-medium tracking-tight text-[var(--on-forest)] opacity-85">
            tn.
          </div>

          <div className="mt-7 space-y-0.5">
            <p className="text-[1.25rem] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--on-forest)]">
              {card.eyebrow}
            </p>
            <p className="text-[1.25rem] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--on-forest)]">
              {card.date}
            </p>
            <h3 className="pt-0.5 font-serif text-[1.75rem] font-medium leading-[1.12] tracking-[-0.025em] text-[#d8b18b]">
              {card.headline}
            </h3>
          </div>

          <ul className="mt-4 space-y-0.5 text-[0.72rem] leading-[1.45] text-[var(--on-forest-muted)]">
            {card.credits.map(line => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>

        {/* Bottom stamp & footer tag */}
        <div className="relative z-10 mt-10">
          <div className="border-t border-[rgba(248,244,235,0.12)] pt-3.5">
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-[var(--on-forest)] opacity-85">
              {card.stampTitle}
            </p>
            <p className="mt-1 text-[0.65rem] leading-[1.45] text-[var(--on-forest-muted)] opacity-80">
              {card.stampDetail}
            </p>
          </div>
          <div className="mt-4 text-[0.68rem] font-medium tracking-tight text-[var(--on-forest)] opacity-75">
            {card.footerTag}
          </div>
        </div>
      </div>
    </div>
  );
};

export const InteractivePaperShowcase: React.FC = () => {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <div className="relative my-10 overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--paper-elevated)] px-5 py-12 sm:px-10 sm:py-16">
      {/* Large subtle background watermark matching the recording */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden"
      >
        <span className="whitespace-nowrap font-sans text-[clamp(4.2rem,14vw,11.5rem)] font-semibold uppercase tracking-[0.18em] text-[var(--ink)] opacity-[0.045]">
          TOKA NANI
        </span>
      </div>

      {/* Three curved 3D paper cards */}
      <div className="relative z-10 mx-auto grid max-w-[1060px] gap-6 md:grid-cols-3 lg:gap-8">
        {SHOWCASE_CARDS.map(card => (
          <CurvedPaperCard key={card.id} card={card} reducedMotion={reducedMotion} />
        ))}
      </div>

      {/* Interaction hint bar */}
      <div className="relative z-10 mt-10 flex items-center justify-center gap-4 text-[0.64rem] font-bold uppercase tracking-[0.2em] text-[var(--muted)]">
        <span>Drag to turn one</span>
        <span aria-hidden="true" className="opacity-45">•</span>
        <span>Hover to light it</span>
      </div>
    </div>
  );
};
