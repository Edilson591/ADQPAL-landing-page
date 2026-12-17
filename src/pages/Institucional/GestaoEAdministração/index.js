import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as S from "./styles";
import { ContainerPrincipal } from "../../../sections/MainContainer/styles";
import imgGestao from "../../../assets/imagens backgroundSections/foto-logo-gestao.webp";
import Hero from "../../../components/Hero";
import SectionHeaders from "../../../sections/MainHeader";
import { diretoriaExecutivaData, diretoriaFiscalData } from "../../../data/diretoriaExecutivaData";
function PageDiretoria() {
    return (_jsxs(_Fragment, { children: [_jsx(Hero, { image: imgGestao, descriptionHero: "imagem do que fazemos" }), _jsxs(ContainerPrincipal, { children: [_jsx(SectionHeaders, { title: "Gest\u00E3o e Administra\u00E7\u00E3o", subtitle: "Diretoria Excutiva", subBackground: true }), _jsxs(S.ContainerTables, { children: [_jsxs(S.Table, { "aria-labelledby": "table-title", children: [_jsx("caption", { id: "table-title", children: "Conselho Administrativo" }), _jsx(S.TableHeader, { children: _jsxs(S.TableRow, { children: [_jsx(S.TableHeaderCell, { scope: "col", children: "Nome" }), _jsx(S.TableHeaderCell, { scope: "col", children: "Cargo" })] }) }), _jsx("tbody", { children: diretoriaExecutivaData.map((director, index) => (_jsxs(S.TableRow, { children: [_jsx(S.TableCell, { children: director.name }), _jsx(S.TableCell, { children: director.role })] }, index))) })] }), _jsxs(S.Table, { "aria-labelledby": "table-title", children: [_jsx("caption", { id: "table-title", children: "Conselho Fiscal" }), _jsx(S.TableHeader, { children: _jsx(S.TableRow, { children: _jsx(S.TableHeaderCell, { scope: "col", children: "Nome" }) }) }), _jsx("tbody", { children: diretoriaFiscalData.map((conselho, index) => (_jsx(S.TableRow, { children: _jsx(S.TableCell, { children: conselho.name }) }, index))) })] })] })] })] }));
}
export default PageDiretoria;
