import { useState, useEffect } from 'react';
import { useGetPokemonListQuery } from '../store/pokemonApi';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { useSearchPokemon } from '../hooks/useSearchPokemon';
import PokemonCard from '../components/ui/PokemonCard';
import SkeletonCard from '../components/ui/SkeletonCard';
import SearchBar from '../components/ui/SearchBar';
import { Title, StickyHeader, Grid, Sentinel, LoadingMore, ResultCount, EmptyMessage } from './HomePage.styles';

const LIMIT = 24;

export default function HomePage() {
  const [offset, setOffset] = useState(0);
  const [allPokemon, setAllPokemon] = useState([]);

  const { data, isFetching } = useGetPokemonListQuery({ limit: LIMIT, offset });

  const {
    search, setSearch,
    isSearching,
    results: searchResults,
    totalMatches,
    hasMoreResults,
    isLoading: isLoadingSearch,
    isEmpty: hasNoResults,
    loadMore: loadMoreSearch,
  } = useSearchPokemon();

  useEffect(() => {
    if (!data?.results || isSearching) return;
    setAllPokemon((prev) => {
      const existing = new Set(prev.map((p) => p.name));
      const fresh = data.results.filter((p) => !existing.has(p.name));
      return fresh.length ? [...prev, ...fresh] : prev;
    });
  }, [data, isSearching]);

  const sentinelRef = useInfiniteScroll(
    () => {
      if (isSearching) loadMoreSearch();
      else setOffset((prev) => prev + LIMIT);
    },
    { enabled: isSearching ? hasMoreResults : !isFetching && !!data?.next }
  );

  const displayList = isSearching ? searchResults : allPokemon;

  return (
    <>
      <Title>Pokédex</Title>
      <StickyHeader>
        <SearchBar value={search} onChange={setSearch} />
        {isSearching && !isLoadingSearch && (
          <ResultCount>
            {hasMoreResults
              ? `Mostrando ${searchResults.length} de ${totalMatches} resultados`
              : `${totalMatches} resultado${totalMatches !== 1 ? 's' : ''}`}
          </ResultCount>
        )}
      </StickyHeader>

      {isLoadingSearch ? (
        <Grid>
          {Array.from({ length: 12 }, (_, i) => <SkeletonCard key={i} />)}
        </Grid>
      ) : hasNoResults ? (
        <EmptyMessage>No se encontraron Pokémon con ese nombre.</EmptyMessage>
      ) : (
        <Grid>
          {displayList.map((p) => (
            <PokemonCard key={p.name} name={p.name} url={p.url} />
          ))}
        </Grid>
      )}

      <Sentinel ref={sentinelRef} />
      {isFetching && !isSearching && <LoadingMore>Cargando más Pokémon...</LoadingMore>}
    </>
  );
}
