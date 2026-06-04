import styled from 'styled-components';

export const Btn = styled.button`
  position: ${({ $inline }) => ($inline ? 'static' : 'absolute')};
  top: ${({ $inline }) => ($inline ? 'auto' : '6px')};
  right: ${({ $inline }) => ($inline ? 'auto' : '6px')};
  width: ${({ $inline }) => ($inline ? 'auto' : '26px')};
  height: ${({ $inline }) => ($inline ? 'auto' : '26px')};
  padding: ${({ $inline }) => ($inline ? '8px 20px' : '0')};
  border-radius: ${({ $inline }) => ($inline ? '8px' : '50%')};
  border: none;
  background: ${({ $inTeam }) => ($inTeam ? '#FFD700' : 'rgba(255,255,255,0.9)')};
  color: ${({ $inTeam }) => ($inTeam ? '#fff' : '#bbb')};
  font-size: 0.85rem;
  font-weight: 700;
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};
  opacity: ${({ $disabled }) => ($disabled ? 0.35 : 1)};
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);
  transition: transform 0.12s, background 0.12s;
  z-index: 1;

  &:hover:not([disabled]) {
    transform: ${({ $inline }) => ($inline ? 'none' : 'scale(1.2)')};
    background: ${({ $inTeam }) => ($inTeam ? '#FFC200' : '#fff')};
    color: ${({ $inTeam }) => ($inTeam ? '#fff' : '#888')};
  }
`;
