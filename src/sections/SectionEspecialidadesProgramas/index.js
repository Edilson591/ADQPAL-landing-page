import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import * as S from "./styles";
import { especialidadesProgramasData } from "../../data/especialidadesProgramasData";
import ButtonLink from "../../components/Button";
import { FaWhatsapp } from "react-icons/fa";
import { Phone } from "lucide-react";
// import CardHover from "../../components/CardHover";
// import fotoContact from "../../assets/imagens backgroundSections/Documento Escaneado_page-0002.jpg";
// interface PropsEspecialidade {
//   isButtonExist: boolean;
// }
function EspecilidadesProgramas() {
    return (_jsx(S.ContainerEspecialidade, { children: _jsx(S.ListProgramas, { children: especialidadesProgramasData === null || especialidadesProgramasData === void 0 ? void 0 : especialidadesProgramasData.map((programa, index) => {
                var _a;
                return (_jsxs(S.ListProgramaItem, { children: [_jsx(S.ItemProgramaTitle, { children: programa.title }), _jsxs(S.ListItem, { children: [(_a = programa.items) === null || _a === void 0 ? void 0 : _a.map((item, index) => (_jsx(S.ListItens, { children: item }, index))), _jsx("div", { className: "contato", children: programa.links && (_jsxs(_Fragment, { children: [_jsx(ButtonLink, { href: "tel:+5582991636096", title: "Ligar para o adqpal", name: "Contato Telef\u00F4nico", icon: _jsx(FaWhatsapp, { size: 24 }) }), _jsx(ButtonLink, { href: "https://wa.me/5582991636096", target: "reg", title: "contato da adqpal pelo whatsapp", name: "contato whatsapp", icon: _jsx(Phone, {}) })] })) })] })] }, index));
            }) }) }));
}
export default EspecilidadesProgramas;
