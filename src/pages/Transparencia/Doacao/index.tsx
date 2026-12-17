import Hero from "../../../components/Hero";
import SectionHeaders from "../../../sections/MainHeader";
import * as S from "./styles";
import ImgDoacao from "../../../assets/background_adppal.png";
import { Container } from "../../../styles";
import { ContainerPrincipal } from "../../../sections/MainContainer/styles";
import { FaCcVisa, FaCcMastercard, FaUniversity } from "react-icons/fa";
import { SiEllo, SiPix } from "react-icons/si";

function PageDoacaoInstitucional() {
  return (
    <S.SectionDoacao>
      <Hero
        image={ImgDoacao}
        marginBottom="4rem"
        descriptionHero="Imagem ilustrativa de Doação Institucional"
      />

      <SectionHeaders
        title="Doação Institucional"
        id="doacao-title"
        subBackground={true}
      />

      <ContainerPrincipal>
        <Container>
          <S.TextoChamada>
            Seja voluntário e faça sua doação. Sua atitude transforma vidas.
          </S.TextoChamada>

          <S.Historia>
            Fundada em 29 de fevereiro de 2012, na cidade de São Miguel dos
            Campos, a <strong>ADQPAL</strong> nasceu com a missão de acolher e
            transformar. Através de ações filantrópicas, a associação representa
            e apoia pacientes dependentes químicos e com transtornos
            psiquiátricos, lutando diariamente contra o preconceito e promovendo
            o bem-estar coletivo. Sua contribuição é uma semente de esperança no
            solo fértil da recuperação e dignidade.
          </S.Historia>

          <S.SubTitulo>Escolha uma forma de doar</S.SubTitulo>

          <S.OpcoesDoacao>
            <S.CardDoacao>
              <SiPix size={40} color="#00B894" />
              <strong>Doação via PIX</strong>
              <p>Chave CNPJ:</p>
              <S.ChavePix>16920069000173</S.ChavePix>
            </S.CardDoacao>

            <S.CardDoacao>
              <FaUniversity size={40} color="#333" />
              <strong>Depósito Bancário</strong>
              <p>Banco do Brasil</p>
              <p>
                Agência: <strong>0824</strong>
              </p>
              <p>
                Conta Corrente: <strong>489387</strong>
              </p>
            </S.CardDoacao>

            <S.CardDoacao>
              <S.ContainerCardCredit>
                <FaCcVisa size={40} color="#1A1F71" />
                <FaCcMastercard size={40} color="#EB001B" />
                <SiEllo size={40} color="#FFC600" />
              </S.ContainerCardCredit>
              <strong>Cartões de Crédito</strong>
              <p>Doe com segurança em nosso portal online.</p>
              <S.BotaoDoacao
                href="https://benfeitoria.com/pagamento/adqpal-211m/contribuicao/valor?ctx=FixedContributeButton"
                target="_blank"
                rel="noopener noreferrer"
              >
                Fazer Doação Online
              </S.BotaoDoacao>
            </S.CardDoacao>
          </S.OpcoesDoacao>
        </Container>
      </ContainerPrincipal>
    </S.SectionDoacao>
  );
}

export default PageDoacaoInstitucional;
