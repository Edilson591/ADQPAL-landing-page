import ContainerCarrossel from "../../components/Slides";
import SectionDoacaoAndVoluntario from "../../sections/Home/sectionDoacaoAndVoluntariado";
import SectionParceiros from "../../sections/Home/sectionParceiros";
import { ContainerPrincipal } from "../../sections/MainContainer/styles";
import { Container } from "../../styles";
import SectionEvents from "../../sections/Home/sectionEventos";

function Home() {
  return (
    <>
      <h1 style={{ position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", border: 0 }}>
        ADQPAL - Associação dos Dependentes Químicos e Portadores de Doenças Psiquiátricas
      </h1>
      <ContainerCarrossel />
      <ContainerPrincipal>
        <Container>
          <SectionEvents/>
          <SectionDoacaoAndVoluntario />
          <SectionParceiros />
        </Container>
      </ContainerPrincipal>
    </>
  );
}

export default Home;
