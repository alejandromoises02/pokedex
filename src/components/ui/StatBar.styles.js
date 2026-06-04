import styled from 'styled-components';

export const Container = styled.div`
  display: grid;
  grid-template-columns: 64px 36px 1fr;
  align-items: center;
  gap: 10px;
`;

export const Label = styled.span`
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #999;
  text-align: right;
`;

export const Value = styled.span`
  font-size: 0.85rem;
  font-weight: 700;
  color: ${({ $color }) => $color};
  text-align: center;
`;

export const Track = styled.div`
  height: 8px;
  background: #efefef;
  border-radius: 999px;
  overflow: hidden;
`;

export const Fill = styled.div`
  height: 100%;
  border-radius: 999px;
  background: ${({ $color }) => $color};
  width: ${({ $pct }) => $pct}%;
  transition: width 0.9s ease-out;
`;
