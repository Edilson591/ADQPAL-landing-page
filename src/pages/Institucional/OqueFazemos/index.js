import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import Hero from "../../../components/Hero";
import HeroOqueFazemos from "../../../assets/imagens backgroundSections/foto-section-doacao.webp";
import { ContainerPrincipal } from "../../../sections/MainContainer/styles";
import SectionHeaders from "../../../sections/MainHeader";
import { Container } from "../../../styles";
import * as S from "./styles";
import SectionPrincipios from "../../../sections/SectionPrincipios";
function PageOQueFazemos() {
    return (_jsxs(_Fragment, { children: [_jsx(Hero, { image: HeroOqueFazemos, descriptionHero: "foto ilustrativa do o que fazemos", objectFit: "fill" }), _jsx(ContainerPrincipal, { children: _jsx(Container, { children: _jsxs(S.ContainerContent, { children: [_jsx(SectionHeaders, { title: "O que Fazemos", subtitle: "Atuamos de forma integrada no tratamento e preven\u00E7\u00E3o da depend\u00EAncia qu\u00EDmica e doen\u00E7as psiqui\u00E1tricas, oferecendo suporte completo aos pacientes e suas fam\u00EDlias.", subBackground: true }), _jsx(SectionPrincipios, { tiposPrincipios: "o-que-fazemos" })] }) }) })] }));
}
export default PageOQueFazemos;
