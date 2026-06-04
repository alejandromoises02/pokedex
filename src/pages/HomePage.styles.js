import styled from 'styled-components';

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 16px;
  padding: 24px;
  max-width: 1000px;
  margin: 0 auto;
`;

export const Card = styled.div`
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  padding: 16px;
  text-align: center;
  text-transform: capitalize;
  cursor: pointer;
  transition: transform 0.15s;

  &:hover {
    transform: translateY(-4px);
  }

  img {
    width: 96px;
    height: 96px;
  }

  p {
    margin-top: 8px;
    font-weight: 500;
  }
`;

export const Title = styled.h1`
  text-align: center;
  padding: 24px 0 0;
  font-size: 2rem;
  color: #e63f2a;
`;
