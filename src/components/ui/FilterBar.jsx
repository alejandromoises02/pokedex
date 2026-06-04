import { TYPE_COLORS, getTypeColor } from '../../utils/typeColors';
import { GENERATIONS } from '../../constants/generations';
import {
  Wrapper, ColumnsRow, Divider, Column, ColumnTitle,
  TypeBtn, GenBtn, ClearSection, ClearBtn,
} from './FilterBar.styles';

export default function FilterBar({ selectedTypes, onToggleType, selectedGens, onToggleGen, onClear, hasActiveFilters }) {
  return (
    <Wrapper>
      <ColumnsRow>
        <Column>
          <ColumnTitle>Tipo</ColumnTitle>
          {Object.keys(TYPE_COLORS).map((type) => (
            <TypeBtn
              key={type}
              $color={getTypeColor(type)}
              $active={selectedTypes.includes(type)}
              onClick={() => onToggleType(type)}
            >
              {type}
            </TypeBtn>
          ))}
        </Column>

        <Divider />

        <Column>
          <ColumnTitle>Generación</ColumnTitle>
          {GENERATIONS.map((gen) => (
            <GenBtn
              key={gen.id}
              $active={selectedGens.includes(gen.id)}
              onClick={() => onToggleGen(gen.id)}
            >
              {gen.label}
            </GenBtn>
          ))}
        </Column>
      </ColumnsRow>

      {hasActiveFilters && (
        <ClearSection>
          <ClearBtn onClick={onClear}>Limpiar filtros</ClearBtn>
        </ClearSection>
      )}
    </Wrapper>
  );
}
