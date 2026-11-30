"use client";

import React, { useMemo } from "react";
import { THEMES } from "@/data/themes";
import {
  QUICK_SEARCH_PRESETS,
  normalizeSearchText,
  searchAndRankPops,
} from "@/lib/popSearch";
import type { ThemeId } from "@/types/pop";

interface CatalogViewProps {
  selectedTheme: ThemeId;
  searchQuery: string;
  catalogIndexExpanded: boolean;
  onSelectTheme: (themeId: ThemeId) => void;
  onToggleCatalogIndex: () => void;
  onOpenPop: (code: string) => void;
  onSearchChange: (query: string) => void;
  onClearSearch: () => void;
  onOpenThemeReader: (themeId: ThemeId) => void;
  onPdfAction: (themeId: ThemeId, action: "view" | "download") => void;
}

export function CatalogView({
  selectedTheme,
  searchQuery,
  catalogIndexExpanded,
  onSelectTheme,
  onToggleCatalogIndex,
  onOpenPop,
  onSearchChange,
  onClearSearch,
  onOpenThemeReader,
  onPdfAction,
}: CatalogViewProps) {
  const activeTheme = useMemo(
    () => THEMES.find((t) => t.id === selectedTheme) ?? THEMES[0],
    [selectedTheme]
  );

  const trimmedQuery = searchQuery.trim();
  const normalizedQuery = useMemo(
    () => normalizeSearchText(trimmedQuery),
    [trimmedQuery]
  );

  const filteredPops = useMemo(
    () => searchAndRankPops(searchQuery, selectedTheme),
    [searchQuery, selectedTheme]
  );

  const isIndexExpanded =
    catalogIndexExpanded ||
    filteredPops.length <= 12 ||
    normalizedQuery.length > 0;
  const visibleIndexItems = isIndexExpanded
    ? filteredPops
    : filteredPops.slice(0, 8);

  return (
    <section id="catalogView" className="fade-in">
      {/* Abas dos 5 Temas */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
            Filtrar por Tema
          </span>
          <span className="text-xs font-bold text-crimson">
            {filteredPops.length}{" "}
            {filteredPops.length === 1 ? "procedimento" : "procedimentos"}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {THEMES.map((t) => {
            const active = selectedTheme === t.id;
            return (
              <button
                key={String(t.id)}
                type="button"
                onClick={() => onSelectTheme(t.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold border transition ${
                  active
                    ? "bg-crimson text-white border-crimson shadow-sm"
                    : "bg-white text-stone-700 border-stone-200 hover:border-crimson hover:text-crimson"
                }`}
              >
                {t.id === "all" ? t.name : `${t.num}. ${t.name}`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Atalhos de Filtragem Específica por Sintoma / Assunto */}
      <div className="mb-5">
        <div className="text-[11px] font-extrabold uppercase tracking-wider text-stone-400 mb-2">
          Filtros Rápidos por Sintoma ou Assunto
        </div>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_SEARCH_PRESETS.map((preset) => {
            const isActivePreset =
              normalizedQuery.length > 0 &&
              normalizedQuery === normalizeSearchText(preset.query);
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  if (isActivePreset) {
                    onClearSearch();
                  } else {
                    onSearchChange(preset.query);
                  }
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                  isActivePreset
                    ? "bg-crimson text-white border-crimson shadow-sm"
                    : "bg-white hover:bg-rose-50 text-stone-700 hover:text-crimson border-stone-200 hover:border-crimson/60"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Aviso de Busca Ativa (Ordenada por Relevância) */}
      {trimmedQuery.length > 0 && (
        <div className="bg-crimson-light/85 border border-crimson-border rounded-xl px-4 py-3 mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-stoneink">
            <span className="font-extrabold text-crimson">
              🔎 Busca ativa por &ldquo;{trimmedQuery}&rdquo;:
            </span>{" "}
            {filteredPops.length === 0
              ? "nenhum POP encontrado com esse filtro."
              : `${filteredPops.length} ${
                  filteredPops.length === 1
                    ? "procedimento relacionado encontrado"
                    : "procedimentos relacionados encontrados (ordenados pelos mais relevantes)"
                }.`}
          </div>
          <button
            type="button"
            onClick={onClearSearch}
            className="text-xs font-extrabold text-crimson hover:text-white bg-white hover:bg-crimson border border-crimson-border hover:border-crimson px-3 py-1.5 rounded-lg transition shrink-0"
          >
            ✕ Limpar busca
          </button>
        </div>
      )}

      {/* Banner descritivo do Tema Selecionado */}
      {trimmedQuery.length === 0 && (
        <div className="bg-white border border-stone-200 border-l-4 border-l-crimson rounded-r-xl p-4 sm:p-5 mb-5 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-crimson mb-1">
                {activeTheme.id === "all"
                  ? "Catálogo Completo"
                  : `Tema ${activeTheme.num}`}
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-stoneink">
                {activeTheme.name}
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                {activeTheme.desc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenThemeReader(activeTheme.id)}
                className="bg-stone-100 hover:bg-stone-200 text-stoneink border border-stone-300 text-xs font-bold px-3 py-2 rounded-lg transition"
              >
                📖 Ler Tema Completo
              </button>
              <button
                type="button"
                onClick={() => onPdfAction(activeTheme.id, "view")}
                className="bg-crimson-light hover:bg-rose-100 text-crimson border border-crimson-border text-xs font-bold px-3 py-2 rounded-lg transition"
              >
                👁 Abrir PDF
              </button>
              <button
                type="button"
                onClick={() => onPdfAction(activeTheme.id, "download")}
                className="bg-crimson hover:bg-crimson-dark text-white text-xs font-bold px-3.5 py-2 rounded-lg shadow-sm transition"
              >
                ⬇ Baixar PDF Completo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Índice Rápido "Neste guia" em Grade de Quadrados Clicáveis */}
      {filteredPops.length > 0 && trimmedQuery.length === 0 && (
        <div id="catalogQuickIndex" className="mb-6">
          <div className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-stone-200">
              <div className="text-xs sm:text-sm font-extrabold text-stoneink">
                Neste guia{" "}
                <span className="font-medium text-stone-500">
                  (clique ou consulte pela sua necessidade)
                </span>
              </div>
              {filteredPops.length > 12 && (
                <button
                  type="button"
                  onClick={onToggleCatalogIndex}
                  className="text-xs font-bold text-crimson hover:underline"
                >
                  {isIndexExpanded
                    ? "Recolher quadrados ↑"
                    : `Ver todos os ${filteredPops.length} quadrados ↓`}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {visibleIndexItems.map((p) => (
                <button
                  key={`quick-${p.code}`}
                  type="button"
                  onClick={() => onOpenPop(p.code)}
                  className="text-left bg-cream/70 hover:bg-white border border-stone-200 hover:border-crimson rounded-xl p-3.5 transition shadow-sm hover:shadow-md group flex flex-col justify-between min-h-[124px]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="bg-crimson-light group-hover:bg-crimson text-crimson group-hover:text-white border border-crimson-border group-hover:border-crimson text-[11px] font-extrabold px-2 py-0.5 rounded transition">
                        {p.code}
                      </span>
                      <span className="text-xs font-extrabold text-crimson opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition">
                        →
                      </span>
                    </div>
                    <div className="text-xs sm:text-[13px] font-extrabold text-stoneink group-hover:text-crimson transition leading-snug">
                      {p.goal}
                    </div>
                  </div>
                  <div className="text-[11.5px] font-medium text-stone-500 group-hover:text-stone-700 mt-2.5 pt-2 border-t border-stone-200/70 line-clamp-2 leading-snug">
                    {p.title}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Grid de Cards Clicáveis (Ordem Invertida: Necessidade -> POP -> Título) */}
      {filteredPops.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPops.map((pop, index) => {
            const theme = THEMES.find((t) => t.id === pop.themeId);
            const isTopMatch = trimmedQuery.length > 0 && index === 0;
            return (
              <button
                key={pop.code}
                type="button"
                onClick={() => onOpenPop(pop.code)}
                className={`text-left bg-white hover:bg-rose-50/30 border rounded-xl p-4 sm:p-5 transition shadow-sm hover:shadow group flex flex-col justify-between ${
                  isTopMatch
                    ? "border-crimson ring-1 ring-crimson/25"
                    : "border-stone-200 hover:border-crimson"
                }`}
              >
                <div>
                  {/* 1º: Objetivo / Necessidade em destaque */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-extrabold uppercase tracking-wide text-crimson">
                      {pop.goal}
                    </span>
                    {isTopMatch && (
                      <span className="shrink-0 bg-crimson-light text-crimson border border-crimson-border text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                        Mais relevante
                      </span>
                    )}
                  </div>

                  {/* 2º e 3º: Selo POP-XXX + Título do procedimento */}
                  <div className="flex items-start gap-2.5">
                    <span className="shrink-0 bg-crimson text-white text-xs font-extrabold px-2.5 py-1 rounded mt-0.5">
                      {pop.code}
                    </span>
                    <h3 className="text-base font-extrabold text-stoneink group-hover:text-crimson transition leading-snug">
                      {pop.title}
                    </h3>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                  {theme && (
                    <span className="font-medium">
                      Tema {theme.num} • {theme.name}
                    </span>
                  )}
                  <span className="font-bold text-crimson group-hover:translate-x-0.5 transition">
                    Ver passos →
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        /* Estado vazio na busca */
        <div className="bg-white border border-stone-200 rounded-xl p-8 text-center">
          <p className="text-base font-bold text-stoneink">
            Nenhum procedimento encontrado para &ldquo;{trimmedQuery}&rdquo;.
          </p>
          <p className="text-sm text-stone-500 mt-1">
            Tente clicar em um dos filtros rápidos acima ou busque termos como
            &ldquo;windows lento&rdquo;, &ldquo;sem internet&rdquo;,
            &ldquo;monitor&rdquo;, &ldquo;onedrive&rdquo; ou &ldquo;senha&rdquo;.
          </p>
          <button
            type="button"
            onClick={onClearSearch}
            className="mt-4 bg-crimson text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-crimson-dark transition"
          >
            Mostrar todos os 38 POPs
          </button>
        </div>
      )}
    </section>
  );
}
