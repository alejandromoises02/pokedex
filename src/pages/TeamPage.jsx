import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromTeam, reorderTeam, selectTeam } from '../store/teamSlice';
import { useGetPokemonByNameQuery } from '../store/pokemonApi';
import { formatId } from '../utils/pokemon';
import { getTypeColor } from '../utils/typeColors';
import { SPRITE_BASE_URL } from '../constants/api';
import {
  Page, Header, Title, TeamCount, Hint, SlotsGrid,
  Slot, RemoveBtn, SlotSprite, SlotNumber, SlotName,
  SlotTypes, TypeBadge, EmptyIcon, BackLink,
  EmptyHint, EmptyHintTitle, EmptyHintSub, GoToPokedexBtn,
} from './TeamPage.styles';

function FilledSlot({ name, dragging, dragOver, onDragStart, onDragEnd, onDragOver, onDragLeave, onDrop, onRemove }) {
  const { data } = useGetPokemonByNameQuery(name);
  const id = data ? String(data.id) : '';
  const sprite = id ? `${SPRITE_BASE_URL}/${id}.png` : '';

  return (
    <Slot
      $filled
      $dragging={dragging}
      $dragOver={dragOver}
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <RemoveBtn onClick={onRemove} title="Quitar del equipo">✕</RemoveBtn>
      {sprite && <SlotSprite src={sprite} alt={name} />}
      {id && <SlotNumber>{formatId(id)}</SlotNumber>}
      <SlotName>{name}</SlotName>
      {data?.types && (
        <SlotTypes>
          {data.types.map(({ type }) => (
            <TypeBadge key={type.name} $color={getTypeColor(type.name)}>
              {type.name}
            </TypeBadge>
          ))}
        </SlotTypes>
      )}
    </Slot>
  );
}

function EmptySlot({ dragOver, onDragOver, onDragLeave, onDrop }) {
  return (
    <Slot
      $filled={false}
      $dragOver={dragOver}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <EmptyIcon>+</EmptyIcon>
    </Slot>
  );
}

export default function TeamPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const team = useSelector(selectTeam);

  const [dragFrom, setDragFrom] = useState(null);
  const [dragOver, setDragOver] = useState(null);

  const handleDrop = (toIndex) => {
    if (dragFrom !== null && dragFrom !== toIndex) {
      const next = [...team];
      const [item] = next.splice(dragFrom, 1);
      next.splice(toIndex, 0, item);
      dispatch(reorderTeam(next));
    }
    setDragFrom(null);
    setDragOver(null);
  };

  return (
    <Page>
      <Header>
        <Title>Mi Equipo</Title>
        <TeamCount>{team.length} / 6</TeamCount>
      </Header>
      <Hint>Arrastra los Pokémon para reordenarlos.</Hint>

      {team.length === 0 && (
        <EmptyHint>
          <EmptyHintTitle>Tu equipo está vacío</EmptyHintTitle>
          <EmptyHintSub>
            Explorá el Pokédex y usá ★ en cualquier Pokémon para sumarlo al equipo.
          </EmptyHintSub>
          <GoToPokedexBtn onClick={() => navigate('/')}>Ir al Pokédex</GoToPokedexBtn>
        </EmptyHint>
      )}

      <SlotsGrid>
        {Array.from({ length: 6 }, (_, i) => {
          const name = team[i];
          const slotDragOver = dragOver === i;

          return name ? (
            <FilledSlot
              key={i}
              name={name}
              dragging={dragFrom === i}
              dragOver={slotDragOver}
              onDragStart={() => setDragFrom(i)}
              onDragEnd={() => { setDragFrom(null); setDragOver(null); }}
              onDragOver={(e) => { e.preventDefault(); setDragOver(i); }}
              onDragLeave={() => setDragOver(null)}
              onDrop={() => handleDrop(i)}
              onRemove={() => dispatch(removeFromTeam(name))}
            />
          ) : (
            <EmptySlot
              key={i}
              dragOver={slotDragOver}
              onDragOver={(e) => { e.preventDefault(); setDragOver(i); }}
              onDragLeave={() => setDragOver(null)}
              onDrop={() => handleDrop(i)}
            />
          );
        })}
      </SlotsGrid>

      <BackLink onClick={() => navigate('/')}>← Volver al Pokédex</BackLink>
    </Page>
  );
}
