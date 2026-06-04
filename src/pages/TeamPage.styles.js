import styled, { keyframes, css } from 'styled-components';

export const Page = styled.div`
  max-width: 700px;
  margin: 0 auto;
  padding: 28px 16px 40px;
`;

export const EmptyHint = styled.div`
  text-align: center;
  padding: 32px 16px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
`;

export const EmptyHintTitle = styled.p`
  font-size: 1rem;
  font-weight: 700;
  color: #555;
`;

export const EmptyHintSub = styled.p`
  font-size: 0.82rem;
  color: #bbb;
  max-width: 300px;
`;

export const GoToPokedexBtn = styled.button`
  margin-top: 8px;
  background: #e63f2a;
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 9px 22px;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.15s;

  &:hover { background: #c9321f; }
`;

export const Header = styled.div`
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 8px;
`;

export const Title = styled.h1`
  font-size: 1.7rem;
  color: #222;
  letter-spacing: -0.5px;
`;

export const TeamCount = styled.span`
  font-size: 0.9rem;
  color: #aaa;
  font-weight: 600;
`;

export const Hint = styled.p`
  font-size: 0.75rem;
  color: #ccc;
  margin-bottom: 24px;
`;

export const SlotsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;

  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const shimmer = keyframes`
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
`;

export const Slot = styled.div`
  border-radius: 16px;
  min-height: 180px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: ${({ $filled }) => ($filled ? 'flex-start' : 'center')};
  position: relative;
  transition: transform 0.15s, box-shadow 0.15s, opacity 0.15s;
  cursor: ${({ $filled }) => ($filled ? 'grab' : 'default')};
  opacity: ${({ $dragging }) => ($dragging ? 0.4 : 1)};

  ${({ $filled }) =>
    $filled
      ? css`
          background: #fff;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.09);
          padding: 12px 10px 10px;
        `
      : css`
          background: #f4f4f4;
          border: 2px dashed #ddd;
        `}

  ${({ $dragOver, $filled }) =>
    $dragOver &&
    css`
      box-shadow: 0 0 0 3px #e63f2a;
      transform: scale(1.03);
    `}

  &:active {
    cursor: grabbing;
  }
`;

export const RemoveBtn = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: none;
  background: #f0f0f0;
  color: #999;
  font-size: 0.65rem;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.12s, color 0.12s;

  &:hover {
    background: #e63f2a;
    color: #fff;
  }
`;

export const SlotSprite = styled.img`
  width: 80px;
  height: 80px;
  object-fit: contain;
  margin: 8px 0 4px;
`;

export const SlotNumber = styled.span`
  font-size: 0.65rem;
  color: #bbb;
  font-weight: 600;
`;

export const SlotName = styled.p`
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: capitalize;
  color: #222;
  margin: 2px 0;
`;

export const SlotTypes = styled.div`
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
  justify-content: center;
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

export const EmptyIcon = styled.span`
  font-size: 1.6rem;
  color: #ccc;
  line-height: 1;
`;

export const BackLink = styled.button`
  background: none;
  border: none;
  color: #e63f2a;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  padding: 0;
  margin-top: 28px;
  display: block;

  &:hover { text-decoration: underline; }
`;
