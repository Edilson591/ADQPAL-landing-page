import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import MainContainer from "../../sections/MainContainer";
import SectionHeaders from "../../sections/MainHeader";
import { Container } from "../../styles";
import { Link } from "react-router-dom";
import { InfoContent } from "../InfoStyles";
export default function TermosDeUso() {
    return (_jsxs(MainContainer, { children: [_jsx(SectionHeaders, { title: "Termos de Uso" }), _jsx(Container, { children: _jsxs(InfoContent, { children: [_jsx("p", { children: _jsx("strong", { children: "Proposta de termos de uso, sujeita \u00E0 aprova\u00E7\u00E3o da associa\u00E7\u00E3o." }) }), _jsx("h2", { children: "Finalidade do site" }), _jsx("p", { children: "Este site apresenta informa\u00E7\u00F5es institucionais, programas, servi\u00E7os e formas de contato com a ADQPAL. Seu conte\u00FAdo \u00E9 informativo e n\u00E3o substitui orienta\u00E7\u00E3o profissional individualizada." }), _jsx("h2", { children: "Uso do conte\u00FAdo" }), _jsx("p", { children: "Solicitamos que o site seja utilizado de forma respons\u00E1vel e que a reprodu\u00E7\u00E3o de seus materiais seja previamente autorizada pela associa\u00E7\u00E3o." }), _jsx("h2", { children: "Links externos" }), _jsx("p", { children: "O site pode apresentar links para p\u00E1ginas de terceiros. O conte\u00FAdo e as pr\u00E1ticas desses sites s\u00E3o de responsabilidade de seus respectivos respons\u00E1veis." }), _jsx("h2", { children: "Atualiza\u00E7\u00F5es e contato" }), _jsxs("p", { children: ["As informa\u00E7\u00F5es e esta proposta poder\u00E3o ser atualizadas. Em caso de d\u00FAvidas, utilize a p\u00E1gina de ", _jsx(Link, { to: "/contato", children: "contato" }), "."] })] }) })] }));
}
