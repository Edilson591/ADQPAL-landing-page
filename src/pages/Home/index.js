import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import ContainerCarrossel from "../../components/Slides";
import SectionDoacaoAndVoluntario from "../../sections/Home/sectionDoacaoAndVoluntariado";
import SectionParceiros from "../../sections/Home/sectionParceiros";
import { ContainerPrincipal } from "../../sections/MainContainer/styles";
import { Container } from "../../styles";
import SectionEvents from "../../sections/Home/sectionEventos";
function Home() {
    return (_jsxs(_Fragment, { children: [_jsx("h1", { style: { position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", border: 0 }, children: "ADQPAL - Associa\u00E7\u00E3o dos Dependentes Qu\u00EDmicos e Portadores de Doen\u00E7as Psiqui\u00E1tricas" }), _jsx(ContainerCarrossel, {}), _jsx(ContainerPrincipal, { children: _jsxs(Container, { children: [_jsx(SectionEvents, {}), _jsx(SectionDoacaoAndVoluntario, {}), _jsx(SectionParceiros, {})] }) })] }));
}
export default Home;
