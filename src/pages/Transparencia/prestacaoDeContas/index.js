import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// import { useState } from "react";
// import Accordion from "../../../components/Accordion";
import SectionHeaders from "../../../sections/MainHeader";
import { SectionContas } from "./styles";
import Hero from "../../../components/Hero";
import { Container } from "../../../styles";
import { ContainerPrincipal } from "../../../sections/MainContainer/styles";
import ImgContas from "../../../assets//imagens backgroundSections/foto-logo-contas.webp";
// import { items } from "../../../features/FinancialReports/YearlyAccordion";
function PageTransparencia() {
    // const [activeIndex, setActiveIndex] = useState<number | null>(null);
    // const handleAccordionChange = (index: number) => {
    //   setActiveIndex(activeIndex === index ? null : index);
    // };
    return (_jsxs(SectionContas, { children: [_jsx(Hero, { image: ImgContas, descriptionHero: "imagem ilustrativa de constas" }), _jsx(ContainerPrincipal, { children: _jsx(Container, { children: _jsx(SectionHeaders, { title: "Presta\u00E7\u00E3o de Contas", subtitle: "Em breve mais informa\u00E7\u00F5es", id: "contas-title", subBackground: true }) }) })] }));
}
export default PageTransparencia;
