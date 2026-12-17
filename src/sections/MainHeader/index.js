import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as S from "./styles";
import imgSubBackground from "../../assets/foto-sub-background.png";
import { useLocation } from "react-router-dom";
function SectionHeaders({ title, subtitle, paddingBottom, subBackground, }) {
    const { pathname } = useLocation();
    return (_jsxs(S.SectionsHeader, { "$paddingBottom": paddingBottom, children: [_jsx(S.HeaderTitle, { as: pathname === "/" ? "h2" : "h1", children: title }), subtitle && _jsx(S.HeaderDescription, { children: subtitle }), subBackground && (_jsx(S.SubBackground, { children: _jsx("img", { src: imgSubBackground, className: "image-subBackground", alt: "imagem de cora\u00E7\u00F5es da sub Background" }) }))] }));
}
export default SectionHeaders;
