import styled from 'styled-components';

export const Page = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 28px 16px 48px;
`;

export const Title = styled.h1`
  font-size: 1.7rem;
  color: #222;
  letter-spacing: -0.5px;
  margin-bottom: 24px;
`;

export const SelectorsRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 8px;
`;

export const SelectorGroup = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const SelectorLabel = styled.span`
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: ${({ $color }) => $color};
  padding-left: 2px;
  display: flex;
  align-items: center;
  gap: 6px;

  &::before {
    content: '';
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: ${({ $color }) => $color};
    flex-shrink: 0;
  }
`;

export const VsLabel = styled.span`
  font-size: 1rem;
  font-weight: 900;
  color: #ccc;
  padding-top: 14px;
  flex-shrink: 0;
`;

export const CompareSection = styled.div`
  margin-top: 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const ChartWrapper = styled.div`
  background: #fff;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.07);
`;

export const ChartTitle = styled.h2`
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #bbb;
  margin-bottom: 12px;
`;

export const StatsSection = styled.div`
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.07);
`;

export const StatRow = styled.div`
  display: grid;
  grid-template-columns: 32px 1fr 52px 1fr 32px;
  align-items: center;
  gap: 6px;
  margin-bottom: 10px;
`;

export const StatLabel = styled.span`
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #aaa;
  text-align: center;
`;

export const StatValue = styled.span`
  font-size: 0.78rem;
  font-weight: 700;
  color: ${({ $winner, $color }) => ($winner ? $color : '#bbb')};
  text-align: ${({ $right }) => ($right ? 'right' : 'left')};
`;

const barBase = `
  height: 8px;
  border-radius: 999px;
  background: #f0f0f0;
  overflow: hidden;
  position: relative;
`;

export const BarLeft = styled.div`
  ${barBase}
  &::after {
    content: '';
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: ${({ $pct }) => $pct}%;
    background: ${({ $color }) => $color};
    opacity: ${({ $winner }) => ($winner ? 1 : 0.5)};
    border-radius: 999px;
    transition: width 0.8s ease-out;
  }
`;

export const BarRight = styled.div`
  ${barBase}
  &::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: ${({ $pct }) => $pct}%;
    background: ${({ $color }) => $color};
    opacity: ${({ $winner }) => ($winner ? 1 : 0.5)};
    border-radius: 999px;
    transition: width 0.8s ease-out;
  }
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
