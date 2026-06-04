import styled from 'styled-components';

export const Title = styled.h1`
  text-align: center;
  padding: 28px 0 8px;
  font-size: 2.2rem;
  color: #e63f2a;
  letter-spacing: -0.5px;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  padding: 16px;
  max-width: 1100px;
  margin: 0 auto;

  @media (min-width: 480px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    padding: 24px;
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(6, 1fr);
  }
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
