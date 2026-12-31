import styled from '../../util/styled';
import { AppStyling } from '../../styles/phone';
import { mediumBorderColor, helperTextColor } from '../../common/color';
import { formComponentsVerticalMergin } from '../../common/style';
import { phone } from '../../common/media';

export const AppWrapper = styled(AppStyling)`
  padding-bottom: 20px;
`;
export const ContentsWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;
export const FormWrapper = styled.form`
  background: var(--surface);
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 12px;
  box-shadow: var(--shadow);
  h2 {
    margin: 0 0 14px;
  }
  p {
    line-height: 1.5;
  }
  > div {
    margin-top: 12px;
  }
  > button {
    margin-bottom: 8px;
  }
  h2 svg {
    color: var(--accent);
    margin-right: 0.5em;
  }
  button[type='submit'] {
    margin: 12px 0;
  }
`;

/**
 * UL for notice.
 */
export const NoticeUl = styled.ul`
  margin: ${formComponentsVerticalMergin} 1em;
  list-style-type: disc;
  list-style-position: inside;
`;

/**
 * Line of warning.
 * Keeps its space even if no error is shown.
 * @internal
 */
export const ErrorLine = styled.p`
  height: 1.1em;
`;

// ---------- Features ----------

export const FeaturesSection = styled.section`
  grid-column: 1/-1;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  column-gap: 24px;
  > h2 {
    grid-column: 1/-1;
  }
  svg {
    color: var(--accent);
    font-size: 1.8em;
  }
`;

export const FeaturesHeading = styled.h2`
  padding-bottom: 2px;
  font-size: 1.2em;
  font-weight: normal;
  color: ${helperTextColor};
  border-bottom: 1px solid ${mediumBorderColor};
`;

export const FeatureWrapper = styled.section`
  display: grid;
  grid-template:
    'icon title' auto
    'icon desc' 1fr / auto 1fr;
  align-content: start;
  h3 {
    margin: 0 0 6px;
  }
  margin: 1rem 0;

  ${phone`
    font-size: 0.93em;
  `};
`;

export const FeatureIcon = styled.div`
  grid-area: icon;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 3px 14px 0 0;
`;

export const FeatureTitle = styled.h3`
  grid-area: title;
  font-size: 1.1em;
  text-shadow: none;
`;
export const FeatureDescription = styled.div`
  grid-area: desc;
  color: ${helperTextColor};

  p {
    line-height: 1.55;
    text-align: justify;
  }
`;

// ---------- Footer ----------
/**
 * Footer of top page.
 * @internal
 */
export const Footer = styled.footer`
  font-size: smaller;
`;
