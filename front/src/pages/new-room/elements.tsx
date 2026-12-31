import styled from '../../util/styled';
import { AppStyling } from '../../styles/phone';

/**
 * Wrapper of whole page.
 */
export const Wrapper = styled(AppStyling)`
  max-width: 860px;
  margin: 0 auto;
  h1 {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  form {
    padding: 4px clamp(15px, 3vw, 34px) 22px;
    border: 1px solid var(--line);
    background: var(--surface);
    border-radius: 12px;
    box-shadow: var(--shadow);
  }
  button[type='submit'] {
    margin-top: 20px;
  }
`;
