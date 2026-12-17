import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import MainContainer from "../../../sections/MainContainer";
import SectionHeaders from "../../../sections/MainHeader";
import { Container } from "../../../styles";
import * as S from "./styles";
import { cardProgramas } from "../../../data/cardHoverContainerData";
import CardHover from "../../../components/CardHover";
function PageProgramas() {
    return (_jsxs(MainContainer, { padding: "4rem 2rem", children: [_jsx(SectionHeaders, { title: "Nossos Programas", subtitle: "Conhe\u00E7a nossos programas para a comunidade" }), _jsx(Container, { children: _jsx(S.ContainerProgramas, { children: _jsx(S.ListItensCard, { children: cardProgramas === null || cardProgramas === void 0 ? void 0 : cardProgramas.map((card, index) => (_jsx(S.ListItensCards, { children: _jsx(CardHover, { image: card.image, title: card.title, description: card.description, link: card.link }) }, index))) }) }) })] }));
}
export default PageProgramas;
