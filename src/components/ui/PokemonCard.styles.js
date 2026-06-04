import styled, { keyframes } from 'styled-components';

const shimmer = keyframes`
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
`;

export const Card = styled.div`
  background: ${({ $typeColor }) =>
    $typeColor
      ? `linear-gradient(160deg, #ffffff 55%, ${$typeColor}28 100%)`
      : '#fff'};
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.09);
  padding: 16px 12px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  position: relative;
  transition: transform 0.15s, box-shadow 0.15s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.14);
  }
`;

export const SpriteWrapper = styled.div`
  position: relative;
  width: 96px;
  height: 96px;
  margin-bottom: 6px;
`;

export const Skeleton = styled.div`
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: linear-gradient(90deg, #ececec 25%, #d8d8d8 50%, #ececec 75%);
  background-size: 200% 100%;
  animation: ${shimmer} 1.4s infinite;
`;

export const Sprite = styled.img`
  position: absolute;
  inset: 0;
  width: 96px;
  height: 96px;
  object-fit: contain;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transition: opacity 0.35s ease;
`;

export const PokemonNumber = styled.span`
  font-size: 0.68rem;
  color: #aaa;
  font-weight: 600;
  letter-spacing: 0.5px;
`;

export const PokemonName = styled.p`
  font-size: 0.85rem;
  font-weight: 700;
  color: #222;
  text-transform: capitalize;
`;

export const TypeList = styled.div`
  display: flex;
  gap: 4px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 6px;
`;

export const TypeBadge = styled.span`
  background: ${({ $color }) => $color};
  color: #fff;
  font-size: 0.6rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  padding: 3px 9px;
  border-radius: 999px;
`;
