import styled from '../../util/styled';
import { formComponentsVerticalMergin } from '../style';
import { phone } from '../media';

/**
 * @package
 */
export const FormWrapper = styled.div`
  margin: ${formComponentsVerticalMergin} 0;
  display: grid;

  grid-template-columns: max-content minmax(0, 1fr);
  gap: 10px 16px;
  > span input {
    width: 100%;
    min-width: 0;
    border-color: var(--line);
    background: var(--soft);
    color: var(--ink);
    padding: 9px 11px;
  }
  ${phone`
    grid-template-columns: minmax(0,1fr);
    gap: 7px;
  `};
`;

/**
 * @package
 */
export const Label = styled.label`
  display: flex;
  flex-flow: column nowrap;
  justify-content: center;
`;

/**
 * @package
 */
export const LabelInner = styled.span`
  font-weight: bold;
`;
