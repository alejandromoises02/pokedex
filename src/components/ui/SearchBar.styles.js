import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  background: #fff;
  border-radius: 999px;
  padding: 10px 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 2px solid transparent;
  transition: border-color 0.15s, box-shadow 0.15s;
  max-width: 460px;
  margin: 8px auto 16px;

  @media (max-width: 500px) {
    margin: 8px 16px 16px;
  }

  &:focus-within {
    border-color: #e63f2a;
    box-shadow: 0 4px 14px rgba(230, 63, 42, 0.15);
  }
`;

export const Icon = styled.span`
  color: #ccc;
  display: flex;
  align-items: center;
  flex-shrink: 0;
`;

export const Input = styled.input`
  flex: 1;
  border: none;
  outline: none;
  font-size: 0.95rem;
  color: #333;
  background: transparent;

  &::placeholder {
    color: #ccc;
  }
`;

export const ClearBtn = styled.button`
  background: #f0f0f0;
  border: none;
  color: #999;
  cursor: pointer;
  font-size: 0.75rem;
  font-weight: 700;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.15s, color 0.15s;

  &:hover {
    background: #e0e0e0;
    color: #555;
  }
`;
