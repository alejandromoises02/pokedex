import styled from 'styled-components';

export const Page = styled.div`
  max-width: 600px;
  margin: 0 auto;
  min-height: 100vh;
  background: #f0f0f0;
`;

export const ErrorState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  min-height: 100vh;
  padding: 32px;
  text-align: center;
`;

export const ErrorTitle = styled.p`
  font-size: 1.1rem;
  font-weight: 700;
  color: #555;
`;

export const ErrorSub = styled.p`
  font-size: 0.85rem;
  color: #aaa;
`;

export const RetryBtn = styled.button`
  background: #e63f2a;
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 10px 24px;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.15s;

  &:hover { background: #c9321f; }
`;

export const HeroGradient = styled.div`
  background: ${({ $colors }) =>
    $colors.length > 1
      ? `linear-gradient(135deg, ${$colors[0]} 0%, ${$colors[1]} 100%)`
      : `linear-gradient(135deg, ${$colors[0]} 0%, ${$colors[0]}aa 100%)`};
  padding: 20px 20px 36px;
  position: relative;
  text-align: center;
  border-radius: 0 0 36px 36px;
`;

export const BackBtn = styled.button`
  position: absolute;
  top: 16px;
  left: 16px;
  background: rgba(255, 255, 255, 0.25);
  border: none;
  border-radius: 20px;
  padding: 6px 14px;
  color: #fff;
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
  backdrop-filter: blur(4px);
  transition: background 0.15s;

  &:hover {
    background: rgba(255, 255, 255, 0.4);
  }
`;

export const HeroId = styled.span`
  position: absolute;
  top: 20px;
  right: 20px;
  color: rgba(255, 255, 255, 0.65);
  font-size: 0.9rem;
  font-weight: 700;
`;

export const HeroSprite = styled.img`
  width: 200px;
  height: 200px;
  object-fit: contain;
  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.28));
  margin: 12px 0 10px;
`;

export const HeroName = styled.h1`
  color: #fff;
  font-size: 1.9rem;
  text-transform: capitalize;
  margin: 0 0 10px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
`;

export const TypeRow = styled.div`
  display: flex;
  gap: 8px;
  justify-content: center;
`;

export const TypeBadge = styled.span`
  background: rgba(255, 255, 255, 0.22);
  border: 1.5px solid rgba(255, 255, 255, 0.55);
  color: #fff;
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  padding: 4px 13px;
  border-radius: 999px;
`;

export const Body = styled.div`
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const SpriteRow = styled.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  flex-wrap: wrap;
`;

export const SpriteThumbnail = styled.img`
  width: 64px;
  height: 64px;
  object-fit: contain;
  border-radius: 10px;
  background: ${({ $active }) => ($active ? '#fff' : '#e4e4e4')};
  border: 2px solid ${({ $active }) => ($active ? '#444' : 'transparent')};
  padding: 4px;
  cursor: pointer;
  transition: transform 0.12s, border-color 0.12s;
  image-rendering: pixelated;

  &:hover {
    transform: scale(1.12);
  }
`;

export const InfoRow = styled.div`
  display: flex;
  gap: 12px;
`;

export const InfoBlock = styled.div`
  flex: 1;
  background: #fff;
  border-radius: 16px;
  padding: 16px;
  text-align: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.07);
`;

export const InfoLabel = styled.p`
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: #bbb;
  font-weight: 700;
  margin-bottom: 4px;
`;

export const InfoValue = styled.p`
  font-size: 1.25rem;
  font-weight: 800;
  color: #222;
`;

export const Section = styled.div`
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.07);
`;

export const SectionTitle = styled.h2`
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #bbb;
  font-weight: 700;
  margin-bottom: 14px;
`;

export const AbilityRow = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

export const AbilityChip = styled.span`
  background: ${({ $hidden }) => ($hidden ? '#f5f5f5' : '#e8f5e9')};
  color: ${({ $hidden }) => ($hidden ? '#999' : '#2e7d32')};
  border: 1px solid ${({ $hidden }) => ($hidden ? '#e0e0e0' : '#c8e6c9')};
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: capitalize;
  padding: 6px 14px;
  border-radius: 999px;
`;

export const StatList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;
