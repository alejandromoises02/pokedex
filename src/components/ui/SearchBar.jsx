import { Wrapper, Icon, Input, ClearBtn } from './SearchBar.styles';

const SearchIconSvg = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

export default function SearchBar({ value, onChange }) {
  return (
    <Wrapper>
      <Icon><SearchIconSvg /></Icon>
      <Input
        type="text"
        placeholder="Buscar Pokémon..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
        spellCheck={false}
      />
      {value && <ClearBtn onClick={() => onChange('')}>✕</ClearBtn>}
    </Wrapper>
  );
}
