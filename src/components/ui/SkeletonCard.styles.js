import styled, { keyframes, css } from 'styled-components';

const shimmerAnim = keyframes`
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
`;

const shimmer = css`
  background: linear-gradient(90deg, #e8e8e8 25%, #d4d4d4 50%, #e8e8e8 75%);
  background-size: 200% 100%;
  animation: ${shimmerAnim} 1.4s infinite;
`;

export const Card = styled.div`
  background: #fff;
  border-radius: 16px;
  padding: 16px 12px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
`;

export const Circle = styled.div`
  width: 96px;
  height: 96px;
  border-radius: 50%;
  ${shimmer}
`;

export const Line = styled.div`
  height: ${({ $height }) => $height ?? '10px'};
  width: ${({ $width }) => $width ?? '60%'};
  border-radius: 999px;
  ${shimmer}
`;

export const BadgeRow = styled.div`
  display: flex;
  gap: 6px;
  margin-top: 2px;
`;

export const Badge = styled.div`
  height: 18px;
  width: 48px;
  border-radius: 999px;
  ${shimmer}
`;
