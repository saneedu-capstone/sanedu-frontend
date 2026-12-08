'use client';

import { useState } from 'react';
import { CheckCircle2, MousePointerClick } from 'lucide-react';
import { cn } from '@/lib/utils';

const CENTER_X = 240;
const CENTER_Y = 162;
const MAX_RADIUS = 100;
const RING_LEVELS = [0.25, 0.5, 0.75, 1];

// Posisi label terkalibrasi per sudut heksagon agar bebas terpotong di semua ukuran layar
const LABEL_LAYOUT_BY_CODE = {
  R: { anchor: 'middle', dx: 0, dy: -26, rectOffsetX: -48, rectWidth: 96 },
  I: { anchor: 'start', dx: 14, dy: -4, rectOffsetX: 0, rectWidth: 112 },
  A: { anchor: 'start', dx: 14, dy: 4, rectOffsetX: 0, rectWidth: 96 },
  S: { anchor: 'middle', dx: 0, dy: 20, rectOffsetX: -46, rectWidth: 92 },
  E: { anchor: 'end', dx: -14, dy: 4, rectOffsetX: -108, rectWidth: 108 },
  C: { anchor: 'end', dx: -14, dy: -4, rectOffsetX: -112, rectWidth: 112 },
};

function polarToCartesian(angleDeg, radius) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: Number((CENTER_X + radius * Math.cos(rad)).toFixed(2)),
    y: Number((CENTER_Y + radius * Math.sin(rad)).toFixed(2)),
  };
}

function buildPolygonPoints(dimensions, radiiScale) {
  return dimensions
    .map((dim) => {
      const scale =
        typeof radiiScale === 'function' ? radiiScale(dim) : radiiScale;
      const { x, y } = polarToCartesian(dim.angleDeg, MAX_RADIUS * scale);
      return `${x},${y}`;
    })
    .join(' ');
}

export default function RiasecExplorer({ riasecDimensions, talentProfile }) {
  // Default pilih dimensi dengan peringkat tertinggi (Investigative)
  const topDimension = [...riasecDimensions].sort((a, b) => a.rank - b.rank)[0];
  const [selectedCode, setSelectedCode] = useState(topDimension?.code || 'I');

  const selectedDimension =
    riasecDimensions.find((dim) => dim.code === selectedCode) ||
    riasecDimensions[0];

  const vertices = riasecDimensions.map((dim) => {
    const scoreScale = dim.score / 100;
    const point = polarToCartesian(dim.angleDeg, MAX_RADIUS * scoreScale);
    const outer = polarToCartesian(dim.angleDeg, MAX_RADIUS);
    const layout = LABEL_LAYOUT_BY_CODE[dim.code] || LABEL_LAYOUT_BY_CODE.R;

    return {
      ...dim,
      point,
      outer,
      layout,
      labelX: outer.x + layout.dx,
      labelY: outer.y + layout.dy,
    };
  });

  const dataPolygonPoints = buildPolygonPoints(
    riasecDimensions,
    (dim) => dim.score / 100
  );

  const handleVertexKeyDown = (event, code) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setSelectedCode(code);
    }
  };

  return (
    <section
      aria-labelledby="riasec-explorer-title"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Kolom Kiri: Peta Minat RIASEC Interaktif */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2
                id="riasec-explorer-title"
                className="text-lg font-bold tracking-tight text-[#0A1931] sm:text-xl"
              >
                Peta Minat RIASEC (Holland Code)
              </h2>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                <MousePointerClick
                  className="size-3.5 text-[#0055CC]"
                  aria-hidden="true"
                />
                <span>Klik dimensi untuk melihat detail</span>
              </p>
            </div>

            <span className="inline-flex items-center rounded-full border border-[#0055CC]/15 bg-[#EBF3FF] px-3 py-1 text-xs font-semibold text-[#0055CC]">
              Aktif: {selectedDimension.name} ({selectedDimension.score}%)
            </span>
          </div>

          {/* Grafik Radar SVG Interaktif (Heksagon) */}
          <div className="mt-4">
            <svg
              viewBox="0 0 480 324"
              className="mx-auto h-auto w-full max-w-[520px] select-none"
              role="group"
              aria-label="Grafik radar interaktif enam dimensi minat RIASEC"
            >
              {/* Jaring Heksagon Konsentris */}
              {RING_LEVELS.map((level) => (
                <polygon
                  key={level}
                  points={buildPolygonPoints(riasecDimensions, level)}
                  fill={level === 1 ? '#FAFAFC' : 'none'}
                  fillOpacity={level === 1 ? '0.65' : undefined}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />
              ))}

              {/* Garis Sumbu dari Pusat */}
              {vertices.map((axis) => (
                <line
                  key={`${axis.code}-axis`}
                  x1={CENTER_X}
                  y1={CENTER_Y}
                  x2={axis.outer.x}
                  y2={axis.outer.y}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />
              ))}

              {/* Penanda Skala Ringkas pada Sumbu Atas */}
              <text
                x={CENTER_X + 4}
                y={CENTER_Y - MAX_RADIUS * 0.5 + 3}
                fill="#94A3B8"
                fontSize="9"
                fontWeight="500"
              >
                50%
              </text>
              <text
                x={CENTER_X + 4}
                y={CENTER_Y - MAX_RADIUS + 10}
                fill="#94A3B8"
                fontSize="9"
                fontWeight="500"
              >
                100%
              </text>

              {/* Poligon Area Data */}
              <polygon
                points={dataPolygonPoints}
                fill="#0055CC"
                fillOpacity="0.15"
                stroke="#0055CC"
                strokeWidth="2"
                strokeLinejoin="round"
              />

              {/* 6 Titik & Label Dimensi Interaktif */}
              {vertices.map((axis) => {
                const isSelected = axis.code === selectedCode;
                return (
                  <g
                    key={axis.code}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    aria-label={`Pilih dimensi ${axis.name} dengan skor ${axis.score} persen`}
                    onClick={() => setSelectedCode(axis.code)}
                    onKeyDown={(event) => handleVertexKeyDown(event, axis.code)}
                    className="group cursor-pointer outline-none"
                  >
                    {/* Area sentuh lebar di sekitar titik data */}
                    <circle
                      cx={axis.point.x}
                      cy={axis.point.y}
                      r="18"
                      fill="transparent"
                    />

                    {/* Highlight Ring untuk Dimensi Terpilih */}
                    {isSelected && (
                      <>
                        <circle
                          cx={axis.point.x}
                          cy={axis.point.y}
                          r="13"
                          fill="#0055CC"
                          fillOpacity="0.12"
                        />
                        <circle
                          cx={axis.point.x}
                          cy={axis.point.y}
                          r="9"
                          fill="none"
                          stroke="#0055CC"
                          strokeWidth="1.75"
                        />
                      </>
                    )}

                    {/* Titik Data */}
                    <circle
                      cx={axis.point.x}
                      cy={axis.point.y}
                      r={isSelected ? 5.75 : 4.25}
                      fill={isSelected ? '#0055CC' : '#0070F3'}
                      stroke="#FFFFFF"
                      strokeWidth={isSelected ? 2.25 : 1.75}
                    />

                    {/* Area klik transparan untuk teks label */}
                    <rect
                      x={axis.labelX + axis.layout.rectOffsetX}
                      y={axis.labelY - 14}
                      width={axis.layout.rectWidth}
                      height="34"
                      rx="6"
                      fill="transparent"
                    />

                    {/* Nama Dimensi */}
                    <text
                      x={axis.labelX}
                      y={axis.labelY}
                      textAnchor={axis.layout.anchor}
                      fill={isSelected ? '#0055CC' : '#0A1931'}
                      fontSize="12"
                      fontWeight={isSelected ? '700' : '600'}
                    >
                      {axis.name}
                    </text>

                    {/* Skor Persentase */}
                    <text
                      x={axis.labelX}
                      y={axis.labelY + 14}
                      textAnchor={axis.layout.anchor}
                      fill={isSelected ? '#0055CC' : '#64748B'}
                      fontSize="11.5"
                      fontWeight={isSelected ? '700' : '500'}
                    >
                      {axis.score}%
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* 6 Filter Pill Ringkas untuk Navigasi Mudah (Mobile & Desktop) */}
          <div className="mt-4 border-t border-slate-100 pt-4">
            <div
              role="group"
              aria-label="Pilih dimensi RIASEC"
              className="grid grid-cols-3 gap-2 sm:grid-cols-6"
            >
              {riasecDimensions.map((dim) => {
                const isSelected = dim.code === selectedCode;
                return (
                  <button
                    key={dim.code}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`${dim.name} (${dim.score}%)`}
                    onClick={() => setSelectedCode(dim.code)}
                    className={cn(
                      'flex cursor-pointer flex-col items-center justify-center rounded-xl border px-2.5 py-2 text-center transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]',
                      isSelected
                        ? 'border-[#0055CC] bg-[#0055CC] text-white shadow-xs'
                        : 'border-slate-200/80 bg-[#FAFAFC] text-[#0A1931] hover:border-[#0055CC]/40 hover:bg-[#EBF3FF]/60'
                    )}
                  >
                    <span className="font-mono text-sm leading-none font-bold">
                      {dim.code}
                    </span>
                    <span
                      className={cn(
                        'mt-1 text-[11px] leading-none font-semibold tabular-nums',
                        isSelected ? 'text-blue-100' : 'text-[#64748B]'
                      )}
                    >
                      {dim.score}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Panel Detail Dinamis & Profil Bakat */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs lg:col-span-5">
          {/* Bagian Atas: Detail Dimensi RIASEC yang Dipilih */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={cn(
                  'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold',
                  selectedDimension.rank <= 2
                    ? 'bg-[#EBF3FF] text-[#0055CC]'
                    : 'bg-slate-100 text-[#64748B]'
                )}
              >
                {selectedDimension.statusLabel}
              </span>
              <span className="font-mono text-xs font-medium text-[#64748B]">
                Kode {selectedDimension.code} • Peringkat #
                {selectedDimension.rank}
              </span>
            </div>

            <div className="mt-4 flex items-baseline justify-between gap-3">
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight text-[#0A1931]">
                  {selectedDimension.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#64748B]">
                  {selectedDimension.subtitle}
                </p>
              </div>
              <span className="text-3xl font-extrabold tracking-tight text-[#0055CC] tabular-nums">
                {selectedDimension.score}%
              </span>
            </div>

            {/* Progress Bar Tipis #0055CC */}
            <div
              role="progressbar"
              aria-label={`Skor ${selectedDimension.name}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={selectedDimension.score}
              className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#EBF3FF]"
            >
              <div
                className="h-full rounded-full bg-[#0055CC] transition-[width] duration-300"
                style={{ width: `${selectedDimension.score}%` }}
              />
            </div>

            {/* Karakter Utama */}
            <div className="mt-5">
              <h4 className="text-xs font-semibold tracking-wider text-[#0A1931] uppercase">
                Karakter Utama
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                {selectedDimension.characterSummary}
              </p>
            </div>

            {/* Kekuatan & Gaya Belajar Terkait */}
            <div className="mt-4">
              <h4 className="text-xs font-semibold tracking-wider text-[#0A1931] uppercase">
                Kekuatan &amp; Gaya Belajar Terkait
              </h4>
              <ul className="mt-2 space-y-2">
                {selectedDimension.learningPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#64748B]"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-[#0055CC]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bagian Bawah: Profil Bakat & Gaya Belajar (4 Slim Bars) */}
          <div className="mt-6 border-t border-slate-200/80 pt-5">
            <h3 className="text-sm font-bold text-[#0A1931]">
              Profil Bakat &amp; Gaya Belajar
            </h3>

            <ul className="mt-3.5 space-y-3">
              {talentProfile.map((trait) => (
                <li key={trait.id}>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#0A1931]">
                      {trait.label}
                    </span>
                    <span className="font-bold text-[#0055CC] tabular-nums">
                      {trait.score}%
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={trait.label}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={trait.score}
                    className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100"
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0055CC] to-[#0070F3]"
                      style={{ width: `${trait.score}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
