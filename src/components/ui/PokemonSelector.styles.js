import styled from 'styled-components';

export const Wrapper = styled.div`
  position: relative;
  flex: 1;
  min-width: 0;
`;

export const InputField = styled.input`
  width: 100%;
  background: #fff;
  border: 2px solid ${({ $error, $accentColor }) =>
    $error ? '#e63f2a' : $accentColor ? $accentColor : '#e8e8e8'};
  border-radius: 12px;
  padding: 12px 14px;
  font-size: 0.9rem;
  outline: none;
  transition: border-color 0.15s;
  box-sizing: border-box;

  &:focus {
    border-color: ${({ $error, $accentColor }) =>
      $error ? '#e63f2a' : $accentColor ? $accentColor : '#555'};
  }

  &::placeholder { color: #ccc; }
`;

export const SelectedCard = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  background: #fff;
  border: 2px solid ${({ $accentColor }) => $accentColor || '#e8e8e8'};
  border-radius: 12px;
  padding: 10px 12px;
  cursor: pointer;
  transition: border-color 0.15s;

  &:hover {
    border-color: ${({ $accentColor }) => $accentColor || '#aaa'};
  }
`;

export const SelectedSprite = styled.img`
  width: 52px;
  height: 52px;
  object-fit: contain;
  flex-shrink: 0;
`;

export const SelectedInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

export const SelectedName = styled.p`
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: capitalize;
  color: #222;
  margin-bottom: 4px;
`;

export const TypeRow = styled.div`
  display: flex;
  gap: 4px;
`;

export const TypeBadge = styled.span`
  background: ${({ $color }) => $color};
  color: #fff;
  font-size: 0.55rem;
  font-weight: 700;
  text-transform: uppercase;
  padding: 2px 7px;
  border-radius: 999px;
`;

export const ClearBtn = styled.button`
  background: #f0f0f0;
  border: none;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 0.7rem;
  color: #999;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.12s, color 0.12s;

  &:hover { background: #e0e0e0; color: #555; }
`;

export const Dropdown = styled.ul`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  background: #fff;
  border: 1.5px solid #e8e8e8;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  max-height: 240px;
  overflow-y: auto;
  z-index: 100;
  list-style: none;
  padding: 6px 0;
  margin: 0;
`;

export const DropdownItem = styled.li`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  cursor: pointer;
  font-size: 0.82rem;
  text-transform: capitalize;
  transition: background 0.1s;

  &:hover { background: #f5f5f5; }
`;

export const ItemId = styled.span`
  font-size: 0.65rem;
  color: #bbb;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
`;

export const NoResults = styled.li`
  padding: 12px 14px;
  font-size: 0.8rem;
  color: #aaa;
  text-align: center;
`;

export const ErrorMsg = styled.p`
  font-size: 0.72rem;
  color: #e63f2a;
  font-weight: 600;
  margin-top: 4px;
  padding-left: 4px;
`;
