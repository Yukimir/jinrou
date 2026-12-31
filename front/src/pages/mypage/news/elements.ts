import styled from '../../../util/styled';
import { SectionWrapper } from '../elements';

export const NewsSectionWrapper = styled(SectionWrapper)<{
  isLoading: boolean;
}>`
  opacity: ${({ isLoading }) => (isLoading ? '0.3' : '1')};
`;

export const NewsTable = styled.table`
  width: 100%;
  :is(th, td) {
    text-align: left;
    padding: 8px 12px;
    border: 0;
    border-bottom: 1px solid var(--line);
    overflow-wrap: anywhere;
  }
  th {
    background: var(--soft);
  }
  tr > :first-child {
    width: 30%;
    color: var(--secondary);
  }
`;
