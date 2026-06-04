import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGetAllPokemonQuery, useGetTypeDataQuery } from '../store/pokemonApi';
import { useDebounce } from './useDebounce';
import { getIdFromUrl } from '../utils/pokemon';
import { GENERATIONS } from '../constants/generations';

const PAGE_SIZE = 24;

function parseTypes(param) {
  return param ? param.split(',').filter(Boolean) : [];
}

function parseGens(param) {
  if (!param) return [];
  return param.split(',').map(Number).filter((n) => Number.isFinite(n) && n > 0);
}

export function useFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const search     = searchParams.get('q')     ?? '';
  const typesParam = searchParams.get('types') ?? '';
  const gensParam  = searchParams.get('gens')  ?? '';

  const selectedTypes = useMemo(() => parseTypes(typesParam), [typesParam]);
  const selectedGens  = useMemo(() => parseGens(gensParam),   [gensParam]);
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [debouncedSearch, typesParam, gensParam]);

  // --- Setters ---
  const setSearch = (val) =>
    setSearchParams((prev) => {
      const p = new URLSearchParams(prev);
      val.trim() ? p.set('q', val) : p.delete('q');
      return p;
    }, { replace: true });

  const toggleType = (type) =>
    setSearchParams((prev) => {
      const p = new URLSearchParams(prev);
      const cur = parseTypes(p.get('types'));
      const next = cur.includes(type) ? cur.filter((t) => t !== type) : [...cur, type];
      next.length ? p.set('types', next.join(',')) : p.delete('types');
      return p;
    });

  const toggleGen = (genId) =>
    setSearchParams((prev) => {
      const p = new URLSearchParams(prev);
      const cur = parseGens(p.get('gens'));
      const next = cur.includes(genId) ? cur.filter((g) => g !== genId) : [...cur, genId];
      next.length ? p.set('gens', next.join(',')) : p.delete('gens');
      return p;
    });

  const clearAll = () => setSearchParams({});

  // --- Data ---
  const { data: allData, isLoading: allDataLoading } = useGetAllPokemonQuery();

  const { data: typeData0, isLoading: typeLoading0 } = useGetTypeDataQuery(
    selectedTypes[0], { skip: !selectedTypes[0] }
  );
  const { data: typeData1, isLoading: typeLoading1 } = useGetTypeDataQuery(
    selectedTypes[1], { skip: !selectedTypes[1] }
  );

  const typeSets = useMemo(() => {
    return [
      selectedTypes[0] ? typeData0 : undefined,
      selectedTypes[1] ? typeData1 : undefined,
    ]
      .filter(Boolean)
      .map((d) => new Set(d.pokemon.map((p) => p.pokemon.name)));
  }, [selectedTypes, typeData0, typeData1]);

  const isTypesLoading =
    (!!selectedTypes[0] && typeLoading0) || (!!selectedTypes[1] && typeLoading1);

  // --- Filtering ---
  const allMatches = useMemo(() => {
    if (!allData?.results) return [];

    let filtered = allData.results;

    if (selectedGens.length > 0) {
      filtered = filtered.filter((p) => {
        const id = Number(getIdFromUrl(p.url));
        return selectedGens.some((genId) => {
          const gen = GENERATIONS.find((g) => g.id === genId);
          return gen != null && id >= gen.range[0] && id <= gen.range[1];
        });
      });
    }

    if (typeSets.length > 0) {
      filtered = filtered.filter((p) => typeSets.some((set) => set.has(p.name)));
    }

    if (debouncedSearch.trim()) {
      const term = debouncedSearch.toLowerCase().trim();
      filtered = filtered.filter((p) => p.name.includes(term));
    }

    return filtered;
  }, [allData, selectedGens, typeSets, debouncedSearch]);

  const hasActiveFilters =
    selectedTypes.length > 0 || selectedGens.length > 0 || search.trim().length > 0;

  const isLoading = allDataLoading || isTypesLoading || search !== debouncedSearch;

  return {
    search, setSearch,
    selectedTypes, toggleType,
    selectedGens, toggleGen,
    clearAll,
    hasActiveFilters,
    results: allMatches.slice(0, visibleCount),
    totalMatches: allMatches.length,
    hasMore: visibleCount < allMatches.length,
    loadMore: () => setVisibleCount((prev) => prev + PAGE_SIZE),
    isLoading,
    isEmpty: !isLoading && allMatches.length === 0 && hasActiveFilters,
  };
}
