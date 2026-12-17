import styled from "styled-components";
import { CustonButton } from "../../../components/Cards/styles";
export const SectionDoacaoAndVoluntario = styled.section `
  padding: 2rem 1rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: 2rem 0;
  }
`;
export const ContainerDoacaoandVoluntario = styled.div `
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;

  border-radius: 8px;
  width: 100%;
  margin: 0 auto;
  max-width: 1280px;
`;
export const SectionsHeader = styled.div `
  margin-bottom: 2rem;
`;
export const SectionContent = styled.div `
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  width: 100%;
  height: 100%;

  .section-doacao-voluntario__content-image {
    max-width: 500px;
    width: 100%;
    height: auto;
    border-radius: 8px;
    box-shadow: 3px 3px 10px rgba(0, 0, 0, 0.5);
    flex-grow: 1;
  }

  .section-doacao-voluntario__content-description {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 100%;
    max-width: 500px;
    height: 100%;

    .section-doacao-voluntario__content-description-title {
      font-size: ${({ theme }) => theme.sizes.large};
      color: ${({ theme }) => theme.colors.textPrimary};
      margin-bottom: 1rem;

      @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        font-size: ${({ theme }) => theme.sizes.medium};
      }
    }

    .section-doacao-voluntario__content-description-text {
      font-size: ${({ theme }) => theme.sizes.medium};
      color: ${(prop) => prop.theme.colors.textPrimary};
      line-height: 1.5;
      opacity: 0.6;
      @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        font-size: ${({ theme }) => theme.sizes.small};
      }
    }
    .section-doacao-voluntario__content-description-button {
      display: flex;
      gap: 1rem;
      flex-direction: column;
      font-weight: bold;
      margin: 0 auto;
      width: 100%;
      margin-top: 1rem;
      align-items: center;

      .text-description {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 8px 6px;
        font-weight: 600;
        font-size: ${({ theme }) => theme.sizes.small};
        line-height: 1.75;
        /* color: ${({ theme }) => theme.colors.textPrimary}; */
        /* background-color: ${({ theme }) => theme.colors.primary}; */
        background-color: ${({ theme }) => theme.colors.textSecondary};
        color: ${({ theme }) => theme.colors.primary};
        /* cursor: pointer; */
        min-width: 60px;
        border-radius: 4px;
        text-transform: uppercase;
        width: 100%;
        transition: background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
          box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
          border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
          color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
      }
    }
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    &.section-doacao-voluntario__content {
      flex-direction: row;
      align-items: center;
      justify-content: center;
      text-align: left;
    }

    .section-doacao-voluntario__content-description {
      margin-left: 1.5rem;
    }
  }
`;
export const Button = styled(CustonButton) `
  display: block;
  font-weight: bold;
  margin: 0 auto;
  width: 100%;
`;
