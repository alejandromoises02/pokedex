import { useState, useEffect, useMemo } from 'react';
import { useGetAllPokemonQuery } from '../store/pokemonApi';
import { useDebounce } from './useDebounce';

const SEARCH_LIMIT = 24;

export function useSearchPokemon() {
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(SEARCH_LIMIT);

  const debouncedSearch = useDebounce(search, 300);
  const isSearching = debouncedSearch.trim().length > 0;

  const { data: allData } = useGetAllPokemonQuery();

  useEffect(() => {
    setVisibleCount(SEARCH_LIMIT);
  }, [debouncedSearch]);

  const { totalMatches, allMatches } = useMemo(() => {
    if (!isSearching || !allData?.results) return { totalMatches: 0, allMatches: [] };
    const term = debouncedSearch.toLowerCase().trim();
    const matches = allData.results.filter((p) => p.name.includes(term));
    return { totalMatches: matches.length, allMatches: matches };
  }, [debouncedSearch, allData, isSearching]);

  return {
    search,
    setSearch,
    isSearching,
    results: allMatches.slice(0, visibleCount),
    totalMatches,
    hasMoreResults: isSearching && visibleCount < totalMatches,
    isLoading: search.trim().length > 0 && (!isSearching || !allData?.results),
    isEmpty: isSearching && !!allData?.results && totalMatches === 0,
    loadMore: () => setVisibleCount((prev) => prev + SEARCH_LIMIT),
  };
}
