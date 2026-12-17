import styled from "styled-components";
export const SectionDoacao = styled.section `
  background-color: #fff;
  padding-bottom: 4rem;
  color: #333;
`;
export const TextoChamada = styled.p `
  font-size: 1.2rem;
  text-align: center;
  margin-bottom: 2rem;
  color: #333;
`;
export const Historia = styled.p `
  font-size: 1rem;
  text-align: justify;
  max-width: 800px;
  margin: 0 auto 2rem;
  line-height: 1.6;
`;
export const SubTitulo = styled.h3 `
  font-size: 1.5rem;
  text-align: center;
  margin: 3rem 0 1rem;
  color: #333;
`;
export const OpcoesDoacao = styled.div `
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
`;
export const ContainerCardCredit = styled.div `
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
`;
export const CardDoacao = styled.div `
  background-color: #f8f8f8;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-direction: column;
  padding: 2rem;
  border-radius: 12px;
  width: 280px;
  text-align: center;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.05);

  strong {
    display: block;
    font-size: 1.1rem;
    margin: 1rem 0 0.5rem;
  }

  p {
    font-size: 0.95rem;
    margin: 0.2rem 0;
    margin-top: 1rem;
  }
`;
export const ChavePix = styled.p `
  font-weight: bold;
  font-size: 1rem;
  color: #00b894;
`;
export const BotaoDoacao = styled.a `
  display: inline-block;
  margin-top: 1rem;
  padding: 0.6rem 1.2rem;
  background-color: #333;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  transition: background-color 0.3s;

  &:hover {
    background-color: #555;
  }
`;
export const Bandeiras = styled.div `
  margin-top: 1rem;
  display: flex;
  justify-content: center;
  gap: 1rem;
`;
