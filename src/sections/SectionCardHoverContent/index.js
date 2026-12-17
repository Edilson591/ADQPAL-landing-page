import { jsx as _jsx } from "react/jsx-runtime";
import * as S from "./styles";
import { cardProgramas, cardGaleria, } from "../../data/cardHoverContainerData";
import CardHover from "../../components/CardHover";
function SectionCardHover({ tiposCard }) {
    const dataCard = tiposCard === "programas" ? cardProgramas : cardGaleria;
    return (_jsx(S.ContainerProgramas, { children: _jsx(S.ListItensCard, { children: dataCard === null || dataCard === void 0 ? void 0 : dataCard.map((card, index) => (_jsx(S.ListItensCards, { children: _jsx(CardHover, { image: card.image, title: card.title, description: card.description, link: card.link, name: card.nameButton || "Saiba Mais" }) }, index))) }) }));
}
export default SectionCardHover;
