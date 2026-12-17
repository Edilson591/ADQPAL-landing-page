import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// import ModalGaleria from "../../../components/ModalGaleria";
import MainContainer from "../../../sections/MainContainer";
import SectionHeaders from "../../../sections/MainHeader";
import SectionCardHover from "../../../sections/SectionCardHoverContent";
import { Container } from "../../../styles";
// import ImageGalleryPage from "./AcaoAedes";
function PageGaleria() {
    return (_jsxs(MainContainer, { children: [_jsx(SectionHeaders, { title: "Galeria de Fotos", subtitle: "Descubra os bastidores dos nossos eventos e instala\u00E7\u00F5es" }), _jsx(Container, { children: _jsx(SectionCardHover, { tiposCard: "galeria" }) })] }));
}
export default PageGaleria;
