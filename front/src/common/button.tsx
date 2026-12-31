import styled from 'styled-components';

export const NormalButton = styled.button`
  margin: 0.3em;
  background: var(--surface);
  color: var(--ink);
`;

export const WideButton = styled.button`
  width: 100%;
  border: none;
  padding: 9px;
  border-radius: 8px;
  font-weight: 600;
  color: var(--primary-ink);
  background: var(--primary);
  &:hover:not(:disabled) {
    background: var(--primary-hover);
  }
`;

export const LinkLikeButton = styled(NormalButton)`
  border: none;
  padding: 1px;
  font-size: 0.95em;
  background: transparent;
  color: var(--accent);
`;
