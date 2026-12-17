import styled from "styled-components";
export const InfoContent = styled.div `
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.6;
  overflow-wrap: anywhere;

  h2 {
    margin: 1.5rem 0 0.5rem;
    font-size: 1.25rem;
  }

  p, li {
    margin-bottom: 0.5rem;
  }

  a {
    color: ${({ theme }) => theme.colors.textSecondary};
    text-decoration: underline;
  }
`;
