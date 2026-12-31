import styled from '../../util/styled';
import { AppStyling } from '../../styles/phone';

export const AppWrapper = styled(AppStyling)`
  display: grid;
  gap: 14px;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  > h1,
  > div,
  > section:nth-last-child(2) {
    grid-column: 1 / -1;
  }
  @media (max-width: 850px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;
export const SectionWrapper = styled.section`
  min-width: 0;
  border-radius: 12px;
  background: white;
  padding: 14px 20px;
  border: 1px solid var(--line);
  h2 {
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 4px 0 14px;
  }
  h2 svg {
    color: var(--accent);
  }
  h2 button {
    margin-left: auto;
  }
  hr {
    border: 0;
    border-top: 1px solid var(--line);
    margin: 16px 0;
  }
  p {
    line-height: 1.6;
  }
  img {
    border-radius: 8px;
  }
`;
