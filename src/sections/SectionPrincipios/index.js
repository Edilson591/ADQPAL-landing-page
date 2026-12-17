import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as S from "./styles";
import { principiosQuemSomos, } from "../../data/principiosQuemSomosData";
import { principiosOQueFazemos } from "../../data/principiosOQueFazemos";
function SectionPrincipios({ tiposPrincipios }) {
    const data = tiposPrincipios === "quem-somos" ? principiosQuemSomos : principiosOQueFazemos;
    return (_jsx(S.ContainerPrincipios, { children: _jsx(S.ListPrincipios, { children: data === null || data === void 0 ? void 0 : data.map((item, index) => (_jsxs(S.ItemPrincipios, { children: [_jsx("div", { className: "list-item__icon", children: item.icon }), _jsx("h3", { className: "list-item__title", children: item.title }), item.description && (_jsx("p", { className: "list-item__text", children: item.description })), item.Listvalues && (_jsx("ul", { className: "list-item", children: item.Listvalues.map((item, index) => (_jsxs("li", { className: "list-item__item", children: [item.icon, item.subTitle] }, index))) }))] }, index))) }) }));
}
export default SectionPrincipios;
