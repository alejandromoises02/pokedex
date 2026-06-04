import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetPokemonByNameQuery } from '../store/pokemonApi';
import { getTypeColor } from '../utils/typeColors';
import { formatId } from '../utils/pokemon';
import { SPRITE_BASE_URL } from '../constants/api';
import StatBar from '../components/ui/StatBar';
import TeamButton from '../components/ui/TeamButton';
import {
  Page,
  ErrorState,
  ErrorTitle,
  ErrorSub,
  RetryBtn,
  HeroGradient,
  BackBtn,
  HeroId,
  HeroSprite,
  HeroName,
  TypeRow,
  TypeBadge,
  Body,
  SpriteRow,
  SpriteThumbnail,
  InfoRow,
  InfoBlock,
  InfoLabel,
  InfoValue,
  Section,
  SectionTitle,
  AbilityRow,
  AbilityChip,
  StatList,
} from './PokemonDetailPage.styles';

export default function PokemonDetailPage() {
  const { name } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, isError, refetch } = useGetPokemonByNameQuery(name);
  const [activeSprite, setActiveSprite] = useState(null);

  if (isLoading) {
    return <Page style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Cargando...</Page>;
  }
  if (isError || !data) {
    return (
      <Page>
        <ErrorState>
          <ErrorTitle>No se pudo cargar el Pokémon</ErrorTitle>
          <ErrorSub>Verificá tu conexión e intentá de nuevo.</ErrorSub>
          <RetryBtn onClick={refetch}>Reintentar</RetryBtn>
          <RetryBtn
            onClick={() => navigate(-1)}
            style={{ background: 'transparent', color: '#aaa', border: '1.5px solid #ddd' }}
          >
            Volver
          </RetryBtn>
        </ErrorState>
      </Page>
    );
  }

  const officialArtwork = `${SPRITE_BASE_URL}/${data.id}.png`;
  const displaySprite = activeSprite ?? officialArtwork;

  const thumbnails = [
    { label: 'Arte', url: officialArtwork },
    data.sprites.other?.['official-artwork']?.front_shiny && {
      label: 'Arte shiny',
      url: data.sprites.other['official-artwork'].front_shiny,
    },
    data.sprites.front_default && { label: 'Normal', url: data.sprites.front_default },
    data.sprites.back_default && { label: 'Espalda', url: data.sprites.back_default },
    data.sprites.front_shiny && { label: 'Shiny', url: data.sprites.front_shiny },
    data.sprites.back_shiny && { label: 'Shiny esp.', url: data.sprites.back_shiny },
  ].filter(Boolean);

  const typeColors = data.types.map(({ type }) => getTypeColor(type.name));
  const primaryColor = typeColors[0];
  const heightM = (data.height / 10).toFixed(1);
  const weightKg = (data.weight / 10).toFixed(1);

  return (
    <Page>
      <HeroGradient $colors={typeColors}>
        <BackBtn onClick={() => navigate(-1)}>← Volver</BackBtn>
        <HeroId>{formatId(data.id)}</HeroId>
        <HeroSprite src={displaySprite} alt={data.name} />
        <HeroName>{data.name}</HeroName>
        <TypeRow>
          {data.types.map(({ type }) => (
            <TypeBadge key={type.name}>{type.name}</TypeBadge>
          ))}
        </TypeRow>
        <div style={{ marginTop: 12 }}>
          <TeamButton name={data.name} inline />
        </div>
      </HeroGradient>

      <Body>
        <SpriteRow>
          {thumbnails.map((s) => (
            <SpriteThumbnail
              key={s.label}
              src={s.url}
              alt={s.label}
              title={s.label}
              $active={displaySprite === s.url}
              onClick={() => setActiveSprite(s.url)}
            />
          ))}
        </SpriteRow>

        <InfoRow>
          <InfoBlock>
            <InfoLabel>Altura</InfoLabel>
            <InfoValue>{heightM} m</InfoValue>
          </InfoBlock>
          <InfoBlock>
            <InfoLabel>Peso</InfoLabel>
            <InfoValue>{weightKg} kg</InfoValue>
          </InfoBlock>
        </InfoRow>

        <Section>
          <SectionTitle>Habilidades</SectionTitle>
          <AbilityRow>
            {data.abilities.map(({ ability, is_hidden }) => (
              <AbilityChip key={ability.name} $hidden={is_hidden}>
                {ability.name}{is_hidden ? '  ★ oculta' : ''}
              </AbilityChip>
            ))}
          </AbilityRow>
        </Section>

        <Section>
          <SectionTitle>Estadísticas base</SectionTitle>
          <StatList>
            {data.stats.map(({ stat, base_stat }) => (
              <StatBar
                key={stat.name}
                name={stat.name}
                value={base_stat}
                color={primaryColor}
              />
            ))}
          </StatList>
        </Section>
      </Body>
    </Page>
  );
}
