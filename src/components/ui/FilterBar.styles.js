import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
`;

export const ColumnsRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1px 1fr;
  flex: 1;
  min-height: 0;
`;

export const Divider = styled.div`
  background: rgba(0, 0, 0, 0.08);
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  padding: 12px 8px;
  gap: 2px;
  overflow-y: auto;
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }
`;

export const ColumnTitle = styled.span`
  font-size: 0.6rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: #bbb;
  padding: 0 4px;
  margin-bottom: 6px;
  flex-shrink: 0;
`;

export const TypeBtn = styled.button`
  width: 100%;
  text-align: left;
  background: ${({ $active, $color }) => ($active ? $color : 'transparent')};
  color: ${({ $active, $color }) => ($active ? '#fff' : $color)};
  border: none;
  font-size: 0.7rem;
  font-weight: ${({ $active }) => ($active ? '700' : '500')};
  text-transform: capitalize;
  padding: 4px 8px;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.1s, color 0.1s;

  &:hover {
    background: ${({ $active, $color }) => ($active ? $color : `${$color}33`)};
    color: ${({ $active, $color }) => ($active ? '#fff' : $color)};
  }
`;

export const GenBtn = styled.button`
  width: 100%;
  text-align: left;
  background: ${({ $active }) => ($active ? '#333' : 'transparent')};
  color: ${({ $active }) => ($active ? '#fff' : '#666')};
  border: none;
  font-size: 0.7rem;
  font-weight: ${({ $active }) => ($active ? '700' : '500')};
  padding: 4px 8px;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.1s, color 0.1s;

  &:hover {
    background: ${({ $active }) => ($active ? '#555' : '#e0e0e0')};
    color: ${({ $active }) => ($active ? '#fff' : '#333')};
  }
`;

export const ClearSection = styled.div`
  border-top: 1px solid rgba(0, 0, 0, 0.07);
  padding: 10px 12px;
  flex-shrink: 0;
`;

export const ClearBtn = styled.button`
  width: 100%;
  background: none;
  border: 1.5px solid #e63f2a;
  color: #e63f2a;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 6px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.12s;

  &:hover { background: #fde8e6; }
`;
