import styled from 'styled-components';

/* ── Layout ─────────────────────────────────────────── */

export const PageLayout = styled.div`
  display: flex;
  align-items: flex-start;
  min-height: 100vh;
`;

export const Sidebar = styled.aside`
  width: 210px;
  flex-shrink: 0;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden;
  background: #e4e4e4;
  border-right: 1px solid rgba(0, 0, 0, 0.07);
  display: flex;
  flex-direction: column;
  scrollbar-width: thin;

  @media (max-width: 767px) {
    display: none;
  }
`;

export const SidebarTitle = styled.h1`
  padding: 20px 16px 8px;
  font-size: 1.5rem;
  color: #e63f2a;
  letter-spacing: -0.5px;
  flex-shrink: 0;
`;

export const ConnectionBanner = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 16px 10px;
  font-size: 0.65rem;
  font-weight: 700;
  color: ${({ $online }) => ($online ? '#22c55e' : '#f97316')};
  flex-shrink: 0;
`;

export const StatusDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${({ $online }) => ($online ? '#22c55e' : '#f97316')};
  flex-shrink: 0;
`;

export const TeamNav = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  background: none;
  border: none;
  border-top: 1px solid rgba(0, 0, 0, 0.07);
  border-bottom: 1px solid rgba(0, 0, 0, 0.07);
  padding: 10px 16px;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 700;
  color: #555;
  text-align: left;
  transition: background 0.12s;
  flex-shrink: 0;

  &:hover { background: rgba(0, 0, 0, 0.04); }
`;

export const TeamNavBadge = styled.span`
  background: ${({ $full }) => ($full ? '#e63f2a' : '#333')};
  color: #fff;
  font-size: 0.65rem;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 999px;
`;

export const CompareNav = styled.button`
  display: flex;
  align-items: center;
  width: 100%;
  background: none;
  border: none;
  border-bottom: 1px solid rgba(0, 0, 0, 0.07);
  padding: 10px 16px;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 700;
  color: #555;
  text-align: left;
  transition: background 0.12s;
  flex-shrink: 0;

  &:hover { background: rgba(0, 0, 0, 0.04); }
`;

export const Main = styled.div`
  flex: 1;
  min-width: 0;
`;

/* ── Sticky search header ───────────── */

export const StickyHeader = styled.div`
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(240, 240, 240, 0.9);
  backdrop-filter: blur(10px);
  padding: 8px 0 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
`;

export const MobileHeaderRow = styled.div`
  display: none;

  @media (max-width: 767px) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px 8px;
  }
`;

export const MobileTitle = styled.h1`
  font-size: 1.4rem;
  color: #e63f2a;
  letter-spacing: -0.3px;
`;

export const MobileFilterToggle = styled.button`
  background: ${({ $active }) => ($active ? '#333' : '#e0e0e0')};
  color: ${({ $active }) => ($active ? '#fff' : '#666')};
  border: none;
  border-radius: 20px;
  padding: 6px 14px;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.15s;

  &:hover {
    background: ${({ $active }) => ($active ? '#555' : '#d0d0d0')};
  }
`;

export const MobileFilterPanel = styled.div`
  display: none;

  @media (max-width: 767px) {
    display: block;
    border-top: 1px solid rgba(0, 0, 0, 0.07);
  }
`;

/* ── Grid, states ──────────────────────────────────── */

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 14px;
  padding: 16px;
  width: 100%;
  box-sizing: border-box;
`;

export const Sentinel = styled.div`
  height: 1px;
  width: 100%;
`;

export const LoadingMore = styled.p`
  text-align: center;
  padding: 20px;
  color: #aaa;
  font-size: 0.85rem;
`;

export const ResultCount = styled.p`
  text-align: center;
  font-size: 0.78rem;
  color: #bbb;
  font-weight: 600;
  letter-spacing: 0.3px;
  padding-bottom: 4px;
`;

export const EmptyMessage = styled.p`
  text-align: center;
  padding: 60px 16px;
  color: #bbb;
  font-size: 0.95rem;
`;
