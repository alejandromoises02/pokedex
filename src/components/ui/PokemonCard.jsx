import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TeamButton from './TeamButton';
import { getIdFromUrl, formatId } from '../../utils/pokemon';
import { SPRITE_BASE_URL } from '../../constants/api';
import {
  Card,
  SpriteWrapper,
  Skeleton,
  Sprite,
  PokemonNumber,
  PokemonName,
} from './PokemonCard.styles';

export default function PokemonCard({ name, url }) {
  const navigate = useNavigate();
  const id = getIdFromUrl(url);
  const sprite = `${SPRITE_BASE_URL}/${id}.png`;
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <Card onClick={() => navigate(`/pokemon/${name}`)}>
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
    </Card>
  );
}
