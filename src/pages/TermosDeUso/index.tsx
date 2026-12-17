import MainContainer from "../../sections/MainContainer";
import SectionHeaders from "../../sections/MainHeader";
import { Container } from "../../styles";
import { Link } from "react-router-dom";
import { InfoContent } from "../InfoStyles";

export default function TermosDeUso() {
  return (
    <MainContainer>
      <SectionHeaders title="Termos de Uso" />
      <Container>
        <InfoContent>
          <p><strong>Proposta de termos de uso, sujeita à aprovação da associação.</strong></p>
          <h2>Finalidade do site</h2>
          <p>Este site apresenta informações institucionais, programas, serviços e formas de contato com a ADQPAL. Seu conteúdo é informativo e não substitui orientação profissional individualizada.</p>
          <h2>Uso do conteúdo</h2>
          <p>Solicitamos que o site seja utilizado de forma responsável e que a reprodução de seus materiais seja previamente autorizada pela associação.</p>
          <h2>Links externos</h2>
          <p>O site pode apresentar links para páginas de terceiros. O conteúdo e as práticas desses sites são de responsabilidade de seus respectivos responsáveis.</p>
          <h2>Atualizações e contato</h2>
          <p>As informações e esta proposta poderão ser atualizadas. Em caso de dúvidas, utilize a página de <Link to="/contato">contato</Link>.</p>
        </InfoContent>
      </Container>
    </MainContainer>
  );
}
