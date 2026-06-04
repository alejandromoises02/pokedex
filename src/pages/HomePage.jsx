import { useState, useEffect } from 'react';
import { useGetPokemonListQuery } from '../store/pokemonApi';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import PokemonCard from '../components/ui/PokemonCard';
import { Title, Grid, Sentinel, LoadingMore } from './HomePage.styles';

const LIMIT = 24;

export default function HomePage() {
  const [offset, setOffset] = useState(0);
  const [allPokemon, setAllPokemon] = useState([]);

  const { data, isFetching } = useGetPokemonListQuery({ limit: LIMIT, offset });

  useEffect(() => {
    if (!data?.results) return;
    setAllPokemon((prev) => {
      const existing = new Set(prev.map((p) => p.name));
      const fresh = data.results.filter((p) => !existing.has(p.name));
      return fresh.length ? [...prev, ...fresh] : prev;
    });
  }, [data]);

  const sentinelRef = useInfiniteScroll(
    () => setOffset((prev) => prev + LIMIT),
    { enabled: !isFetching && !!data?.next }
  );

  return (
    <>
      <Title>Pokédex</Title>
      <Grid>
        {allPokemon.map((p) => (
          <PokemonCard key={p.name} name={p.name} url={p.url} />
        ))}
      </Grid>
      <Sentinel ref={sentinelRef} />
      {isFetching && <LoadingMore>Cargando más Pokémon...</LoadingMore>}
    </>
  );
}
