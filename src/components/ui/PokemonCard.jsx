import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGetPokemonByNameQuery } from '../../store/pokemonApi';
import TeamButton from './TeamButton';
import { getIdFromUrl, formatId } from '../../utils/pokemon';
import { getTypeColor } from '../../utils/typeColors';
import { SPRITE_BASE_URL } from '../../constants/api';
import {
  Card,
  SpriteWrapper,
  Skeleton,
  Sprite,
  PokemonNumber,
  PokemonName,
  TypeList,
  TypeBadge,
} from './PokemonCard.styles';

export default function PokemonCard({ name, url }) {
  const navigate = useNavigate();
  const id = getIdFromUrl(url);
  const sprite = `${SPRITE_BASE_URL}/${id}.png`;

  const { data } = useGetPokemonByNameQuery(name);
  const [imgLoaded, setImgLoaded] = useState(false);

  const primaryType = data?.types?.[0]?.type?.name;

  return (
    <Card
      $typeColor={primaryType ? getTypeColor(primaryType) : null}
      onClick={() => navigate(`/pokemon/${name}`)}
    >
      <TeamButton name={name} />
      <SpriteWrapper>
        {!imgLoaded && <Skeleton />}
        <Sprite
          src={sprite}
          alt={name}
          $visible={imgLoaded}
          onLoad={() => setImgLoaded(true)}
        />
      </SpriteWrapper>

      <PokemonNumber>{formatId(id)}</PokemonNumber>
      <PokemonName>{name}</PokemonName>

      {data?.types && (
        <TypeList>
          {data.types.map(({ type }) => (
            <TypeBadge key={type.name} $color={getTypeColor(type.name)}>
              {type.name}
            </TypeBadge>
          ))}
        </TypeList>
      )}
    </Card>
  );
}
