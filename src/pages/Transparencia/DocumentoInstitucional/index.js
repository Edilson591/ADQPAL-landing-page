import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Hero from "../../../components/Hero";
import SectionHeaders from "../../../sections/MainHeader";
import * as S from "./styles";
import ImgDocumentos from "../../../assets/imagens backgroundSections/foto-logo-documentos.webp";
import { Container } from "../../../styles";
import { dataDocumentosInstitucionais } from "../../../data/dataDocumentosInstitucional";
import { FileText } from "lucide-react";
import { ContainerPrincipal } from "../../../sections/MainContainer/styles";
function PageDocumentosInstituicao() {
    return (_jsxs(S.SectionDocumentos, { children: [_jsx(Hero, { image: ImgDocumentos, marginBottom: "4rem", descriptionHero: "imagem ilustrativa de Documentos" }), _jsx(SectionHeaders, { title: "Documentos Institui\u00E7\u00E3o", id: "contas-title", subBackground: true }), _jsx(S.ContainerOverlay, { children: _jsx(ContainerPrincipal, { children: _jsx(Container, { children: _jsx(S.ListContainer, { children: _jsx(S.StyledList, { children: dataDocumentosInstitucionais.map((doc, index) => (_jsxs(S.StyledListItem, { children: [_jsx(FileText, { size: 16, style: { flexShrink: 0 } }), _jsx("a", { href: doc.link, target: "_blank", rel: "noopener noreferrer", children: doc.title })] }, index))) }) }) }) }) })] }));
}
export default PageDocumentosInstituicao;
