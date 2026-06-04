import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { useFilters } from '../hooks/useFilters';
import { useConnectionStatus } from '../hooks/useConnectionStatus';
import { MAX_TEAM_SIZE, selectTeam } from '../store/teamSlice';
import PokemonCard from '../components/ui/PokemonCard';
import SkeletonCard from '../components/ui/SkeletonCard';
import SearchBar from '../components/ui/SearchBar';
import FilterBar from '../components/ui/FilterBar';
import {
  PageLayout, Sidebar, SidebarTitle, ConnectionBanner, StatusDot,
  TeamNav, TeamNavBadge, CompareNav, Main,
  StickyHeader, MobileHeaderRow, MobileTitle, MobileFilterToggle, MobileFilterPanel,
  Grid, Sentinel, ResultCount, EmptyMessage,
} from './HomePage.styles';

export default function HomePage() {
  const {
    search, setSearch,
    selectedTypes, toggleType,
    selectedGens, toggleGen,
    clearAll, hasActiveFilters,
    results,
    totalMatches, hasMore,
    loadMore,
    isLoading,
    isEmpty,
  } = useFilters();

  const navigate = useNavigate();
  const team = useSelector(selectTeam);
  const online = useConnectionStatus();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(hasActiveFilters);
  const activeFilterCount = selectedTypes.length + selectedGens.length;

  const sentinelRef = useInfiniteScroll(loadMore, {
    enabled: hasMore,
    key: results.length,
  });

  const filterBarProps = {
    selectedTypes, onToggleType: toggleType,
    selectedGens,  onToggleGen: toggleGen,
    onClear: clearAll, hasActiveFilters,
  };

  return (
    <PageLayout>
      <Sidebar>
        <SidebarTitle>Pokédex</SidebarTitle>
        <ConnectionBanner $online={online}>
          <StatusDot $online={online} />
          {online ? 'En línea' : 'Sin conexión · datos en caché'}
        </ConnectionBanner>
        <TeamNav onClick={() => navigate('/team')}>
          Mi Equipo
          <TeamNavBadge $full={team.length >= MAX_TEAM_SIZE}>
            {team.length}/{MAX_TEAM_SIZE}
          </TeamNavBadge>
        </TeamNav>
        <CompareNav onClick={() => navigate('/compare')}>
          Comparar Pokémon
        </CompareNav>
        <FilterBar {...filterBarProps} />
      </Sidebar>

      <Main>
        <StickyHeader>
          <MobileHeaderRow>
            <MobileTitle>Pokédex</MobileTitle>
            <MobileFilterToggle
              $active={activeFilterCount > 0}
              onClick={() => setMobileFiltersOpen((v) => !v)}
            >
              Filtros{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </MobileFilterToggle>
          </MobileHeaderRow>

          {mobileFiltersOpen && (
            <MobileFilterPanel>
              <FilterBar {...filterBarProps} />
            </MobileFilterPanel>
          )}

          <SearchBar value={search} onChange={setSearch} />

          {hasActiveFilters && !isLoading && (
            <ResultCount>
              {hasMore
                ? `Mostrando ${results.length} de ${totalMatches} resultados`
                : `${totalMatches} resultado${totalMatches !== 1 ? 's' : ''}`}
            </ResultCount>
          )}
        </StickyHeader>

        {isLoading ? (
          <Grid>
            {Array.from({ length: 12 }, (_, i) => <SkeletonCard key={i} />)}
          </Grid>
        ) : isEmpty ? (
          <EmptyMessage>No se encontraron Pokémon con esos filtros.</EmptyMessage>
        ) : (
          <Grid>
            {results.map((p) => (
              <PokemonCard key={p.name} name={p.name} url={p.url} />
            ))}
          </Grid>
        )}

        <Sentinel ref={sentinelRef} />
      </Main>
    </PageLayout>
  );
}
