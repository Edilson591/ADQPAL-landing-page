import * as S from "./styles";
import { Mail, Phone } from "lucide-react";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { Container } from "../../styles";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <S.FooterContainer className="footer">
      <Container>
        <S.FooterGrid className="footer__grid">
          <S.FooterSection className="footer__section">
            <h4 className="footer__title">Nosso Compromisso</h4>
            <p className="footer__description">
              Somos a Associação dos Dependentes Químicos e Portadores de
              Doenças Psiquiátricas de São Miguel dos Campos, comprometidos em
              proporcionar apoio, reabilitação e qualidade de vida.
            </p>
          </S.FooterSection>

          <S.FooterSection className="footer__section">
            <S.ContactsContainer className="content-contact">
              <h4 id="contact" className="footer-contact__title">
                Contato
              </h4>
              <ul className="footer-contact__list">
                <li className="footer-contact__list-item">
                  <a
                    href="mailto:associacaoadpaloficial@gmail.com"
                    title="Enviar um e-mail para adqpal"
                    className="footer-contact__link"
                  >
                    <Mail />
                    associacaoadpaloficial@gmail.com
                  </a>
                </li>
                <li className="footer-contact__list-item">
                  <a
                    href="tel:+5582991636096"
                    title="Ligar para o adqpal"
                    className="footer-contact__link"
                  >
                    <Phone />
                    +55 82 99163-6096
                  </a>
                </li>
                <li className="footer-contact__list-item">
                  <a
                    href="https://wa.me/5582991636096"
                    title="contato de whatsapp"
                    className="footer-contact__link"
                    target="reg"
                  >
                    <FaWhatsapp size={24} />
                    82 99163-6096
                  </a>
                </li>
                <li className="footer-contact__list-item">
                  <a
                    href="https://instagram.com/adqpa.lsmc"
                    title="contato de instragram"
                    className="footer-contact__link"
                    target="reg"
                  >
                    <FaInstagram size={24} />
                    Instagram
                  </a>
                </li>
              </ul>
            </S.ContactsContainer>
            <S.AttendanceContainer className="content-horario">
              <h3 className="attendance-title">Horário de Atendimento</h3>
              <ul className="attendance-list">
                <li className="attendance-list-item">
                  <span className="attendance-list__day">Segunda a Sexta</span>
                  <span className="attendance-list__time">8:00 às 17:00</span>
                </li>
                <li className="attendance-list-item">
                  <span className="attendance-list__day">Sábado</span>
                  <span className="attendance-list__time">8:00 às 14:00</span>
                </li>
              </ul>
            </S.AttendanceContainer>
          </S.FooterSection>
          <S.FooterSection
            aria-labelledby="location"
            className="footer__section"
          >
            <h4 id="location" className="footer__title">
              Localização
            </h4>
            <p className="footer__description">
              Praça Dr José Inácio 173, São Miguel dos Campos - AL 57241-234
            </p>
            <S.MapIframe
              src="https://maps.google.com/maps?q=-9.782474%2C-36.098004&z=16&output=embed"
              loading="lazy"
              title="Localização no mapa"
              aria-label="Mapa de localização da nossa instituição"
              className="footer__map"
            />
          </S.FooterSection>
        </S.FooterGrid>

        <S.FooterNav aria-label="Links institucionais">
          <Link to="/institucional/quemsomos/">Quem Somos</Link>
          <Link to="/contato/">Contato</Link>
          <Link to="/termos-de-uso/">Termos de Uso</Link>
        </S.FooterNav>

        <S.Copyright className="footer__copyright">
          © 2024 ADQPAL. Todos os direitos reservados.
        </S.Copyright>
      </Container>
    </S.FooterContainer>
  );
}

export default Footer;
