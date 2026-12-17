import MainContainer from "../../sections/MainContainer";
import SectionHeaders from "../../sections/MainHeader";
import { Container } from "../../styles";
import { InfoContent } from "../InfoStyles";

export default function Contato() {
  return (
    <MainContainer>
      <SectionHeaders title="Contato" subtitle="Entre em contato com a ADQPAL." />
      <Container>
        <InfoContent>
          <h2>Endereço</h2>
          <p>Praça Dr José Inácio, 173, São Miguel dos Campos - AL, 57241-234</p>
          <h2>Canais de contato</h2>
          <ul>
            <li>Telefone: <a href="tel:+5582991636096">+55 82 99163-6096</a></li>
            <li>E-mail: <a href="mailto:associacaoadpaloficial@gmail.com">associacaoadpaloficial@gmail.com</a></li>
            <li>WhatsApp: <a href="https://wa.me/5582991636096">82 99163-6096</a></li>
          </ul>
          <h2>Horário de atendimento</h2>
          <p>Segunda a sexta: 8:00 às 17:00<br />Sábado: 8:00 às 14:00</p>
        </InfoContent>
      </Container>
    </MainContainer>
  );
}
