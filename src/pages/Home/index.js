import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import ContainerCarrossel from "../../components/Slides";
import SectionDoacaoAndVoluntario from "../../sections/Home/sectionDoacaoAndVoluntariado";
import SectionParceiros from "../../sections/Home/sectionParceiros";
import { ContainerPrincipal } from "../../sections/MainContainer/styles";
import { Container } from "../../styles";
import SectionEvents from "../../sections/Home/sectionEventos";
function Home() {
    return (_jsxs(_Fragment, { children: [_jsx(ContainerCarrossel, {}), _jsx(ContainerPrincipal, { children: _jsxs(Container, { children: [_jsx(SectionEvents, {}), _jsx(SectionDoacaoAndVoluntario, {}), _jsx(SectionParceiros, {})] }) })] }));
}
export default Home;
