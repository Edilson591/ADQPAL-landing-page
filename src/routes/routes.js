import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Route, Routes as RouterRoutes } from "react-router-dom";
import Home from "../pages/Home";
import PageTransparencia from "../pages/Transparencia/prestacaoDeContas";
import PageDocumentosInstituicao from "../pages/Transparencia/DocumentoInstitucional";
import PageQuemSomos from "../pages/Institucional/QuemSomos";
import PageOQueFazemos from "../pages/Institucional/OqueFazemos";
import PageDiretoria from "../pages/Institucional/GestaoEAdministração";
import PageServices from "../pages/Comunicação/Serviços";
import PageProgramas from "../pages/Comunicação/Programas";
import PageAssistenciaFamiliar from "../pages/Comunicação/Programas/PAF";
import PageGaleria from "../pages/Comunicação/Galeria";
import GaleriaContent from "../pages/Comunicação/Galeria/GaleriaContent";
import PageDoacaoInstitucional from "../pages/Transparencia/Doacao";
import Contato from "../pages/Contato";
import TermosDeUso from "../pages/TermosDeUso";
function Routes() {
    return (_jsxs(RouterRoutes, { children: [_jsx(Route, { path: "/", element: _jsx(Home, {}) }), _jsx(Route, { path: "/contato", element: _jsx(Contato, {}) }), _jsx(Route, { path: "/termos-de-uso", element: _jsx(TermosDeUso, {}) }), _jsx(Route, { path: "/transparencia/prestacao-de-contas", element: _jsx(PageTransparencia, {}) }), _jsx(Route, { path: "/transparencia/documentos-institucionais", element: _jsx(PageDocumentosInstituicao, {}) }), _jsx(Route, { path: "/institucional/doacao", element: _jsx(PageDoacaoInstitucional, {}) }), _jsx(Route, { path: "/institucional/quemsomos", element: _jsx(PageQuemSomos, {}) }), _jsx(Route, { path: "/institucional/oquefazemos", element: _jsx(PageOQueFazemos, {}) }), _jsx(Route, { path: "/institucional/gestaoeadministracao", element: _jsx(PageDiretoria, {}) }), _jsx(Route, { path: "/comunicacao/programas/PAF", element: _jsx(PageAssistenciaFamiliar, {}) }), _jsx(Route, { path: "/comunicacao/programas", element: _jsx(PageProgramas, {}) }), _jsx(Route, { path: "/comunicacao/servicos", element: _jsx(PageServices, {}) }), _jsx(Route, { path: "comunicacao/galeria-de-fotos", element: _jsx(PageGaleria, {}) }), _jsx(Route, { path: "comunicacao/galeria-de-fotos/:galeria", element: _jsx(GaleriaContent, {}) })] }));
}
export default Routes;
