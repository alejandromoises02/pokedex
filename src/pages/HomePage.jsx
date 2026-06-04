import { useGetPokemonListQuery } from '../store/pokemonApi';
import { Grid, Card, Title } from './HomePage.styles';

function getIdFromUrl(url) {
  const parts = url.replace(/\/$/, '').split('/');
  return parts[parts.length - 1];
}

function PokemonCard({ name, url }) {
  const id = getIdFromUrl(url);
  const sprite = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

  return (
    <Card>
      <img src={sprite} alt={name} />
      <p>#{id} {name}</p>
    </Card>
  );
}

export default function HomePage() {
  const { data, isLoading, isError } = useGetPokemonListQuery({ limit: 20, offset: 0 });

  if (isLoading) return <p style={{ textAlign: 'center', marginTop: 40 }}>Loading...</p>;
  if (isError) return <p style={{ textAlign: 'center', marginTop: 40 }}>Error cargando Pokémon.</p>;

  return (
    <>
      <Title>Pokédex</Title>
      <Grid>
        {data?.results.map((p) => (
          <PokemonCard key={p.name} name={p.name} url={p.url} />
        ))}
      </Grid>
    </>
  );
}
