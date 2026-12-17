import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Cards from "../../../components/Cards";
import MainContainer from "../../../sections/MainContainer";
import SectionHeaders from "../../../sections/MainHeader";
import * as S from "./styles";
import { cardsAcaoECampanhas, cardsAtendimentoData } from "../../../data/serviceData";
import { cardsExamesData } from "../../../data/serviceData";
import { Container } from "../../../styles";
function PageServices() {
    return (_jsxs(MainContainer, { padding: "4rem 0", children: [_jsx(SectionHeaders, { title: "Exames e Servi\u00E7os", subtitle: "Conhe\u00E7a nossos servi\u00E7os e exames dispon\u00EDveis" }), _jsx(Container, { children: _jsxs(S.ContainerServices, { role: "main", children: [_jsxs(S.Section, { children: [_jsx(S.SectionTitle, { id: "exames-section", children: "Exames" }), _jsx(S.ExamesList, { "aria-labelledby": "exames-section", role: "list", children: cardsExamesData.map((card, index) => (_jsx("li", { role: "listitem", tabIndex: 0, "aria-label": `Serviço: ${card.titulo}`, children: _jsx(Cards, { imagem: card.imagem || "", titulo: card.titulo, height: card.height, paddingCard: card.paddingCard }) }, index))) })] }), _jsxs(S.Section, { children: [_jsx(S.SectionTitle, { id: "atendimentos-section", children: "Atendimentos" }), _jsx(S.ExamesList, { "aria-labelledby": "atendimentos-section", role: "list", children: cardsAtendimentoData.map((card, index) => (_jsx("li", { role: "listitem", tabIndex: 0, "aria-label": `Serviço: ${card.titulo}`, children: _jsx(Cards, { imagem: card.imagem || "", titulo: card.titulo, height: card.height, paddingCard: card.paddingCard }) }, index))) })] }), _jsxs(S.Section, { children: [_jsx(S.SectionTitle, { id: "atendimentos-section", children: "A\u00E7\u00F5es e Campanhas" }), _jsx(S.ExamesList, { "aria-labelledby": "atendimentos-section", role: "list", children: cardsAcaoECampanhas.map((card, index) => (_jsx("li", { role: "listitem", tabIndex: 0, "aria-label": `Serviço: ${card.titulo}`, children: _jsx(Cards, { imagem: card.imagem || "", titulo: card.titulo, height: card.height, paddingCard: card.paddingCard }) }, index))) })] })] }) })] }));
}
export default PageServices;
