import { useState, useRef, useEffect, useMemo } from 'react';
import { useGetAllPokemonQuery, useGetPokemonByNameQuery } from '../../store/pokemonApi';
import { useDebounce } from '../../hooks/useDebounce';
import { getTypeColor } from '../../utils/typeColors';
import { getIdFromUrl } from '../../utils/pokemon';
import { SPRITE_BASE_URL } from '../../constants/api';
import {
  Wrapper, InputField, SelectedCard, SelectedSprite, SelectedInfo,
  SelectedName, TypeRow, TypeBadge, ClearBtn,
  Dropdown, DropdownItem, ItemId, NoResults, ErrorMsg,
} from './PokemonSelector.styles';

function SelectedPreview({ name, onClear, accentColor }) {
  const { data } = useGetPokemonByNameQuery(name);
  const id = data?.id ?? '';
  const sprite = id ? `${SPRITE_BASE_URL}/${id}.png` : '';

  return (
    <SelectedCard $accentColor={accentColor}>
      {sprite && <SelectedSprite src={sprite} alt={name} />}
      <SelectedInfo>
        <SelectedName>{name}</SelectedName>
        {data?.types && (
          <TypeRow>
            {data.types.map(({ type }) => (
              <TypeBadge key={type.name} $color={getTypeColor(type.name)}>
                {type.name}
              </TypeBadge>
            ))}
          </TypeRow>
        )}
      </SelectedInfo>
      <ClearBtn onClick={onClear} title="Cambiar Pokémon">✕</ClearBtn>
    </SelectedCard>
  );
}

export default function PokemonSelector({ value, onChange, exclude, placeholder = 'Buscar Pokémon...', error, accentColor }) {
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const inputRef = useRef(null);
  const debouncedSearch = useDebounce(search, 150);

  const { data: allData } = useGetAllPokemonQuery();

  useEffect(() => {
    const handler = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
        setSearch('');
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const options = useMemo(() => {
    if (!allData?.results || !debouncedSearch.trim()) return [];
    const term = debouncedSearch.toLowerCase();
    return allData.results
      .filter((p) => p.name !== exclude && p.name.includes(term))
      .slice(0, 12);
  }, [allData, debouncedSearch, exclude]);

  const handleSelect = (name) => {
    onChange(name);
    setOpen(false);
    setSearch('');
  };

  const handleClear = (e) => {
    e.stopPropagation();
    onChange('');
    setSearch('');
    setOpen(false);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  if (value) {
    return (
      <Wrapper ref={wrapperRef}>
        <SelectedPreview name={value} onClear={handleClear} accentColor={accentColor} />
      </Wrapper>
    );
  }

  return (
    <Wrapper ref={wrapperRef}>
      <InputField
        ref={inputRef}
        placeholder={placeholder}
        value={search}
        onChange={(e) => { setSearch(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        $error={!!error}
        $accentColor={accentColor}
        autoComplete="off"
      />

      {open && debouncedSearch.trim() && (
        <Dropdown>
          {options.length > 0
            ? options.map((p) => (
                <DropdownItem key={p.name} onClick={() => handleSelect(p.name)}>
                  <ItemId>#{String(getIdFromUrl(p.url)).padStart(4, '0')}</ItemId>
                  {p.name}
                </DropdownItem>
              ))
            : <NoResults>Sin resultados</NoResults>}
        </Dropdown>
      )}

      {error && <ErrorMsg>{error}</ErrorMsg>}
    </Wrapper>
  );
}
