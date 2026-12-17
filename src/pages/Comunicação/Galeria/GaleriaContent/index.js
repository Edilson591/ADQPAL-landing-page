import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// import { useState } from "react";
import MainContainer from "../../../../sections/MainContainer";
import { useParams } from "react-router-dom";
import { imagensGalery } from "../../../../data/imagensGaleriaData";
import SectionHeaders from "../../../../sections/MainHeader";
import { Container } from "../../../../styles";
import * as S from "./styles";
import ImageGalleryPage from "../../../../components/ModalGaleria";
function GaleriaContent() {
    const { galeria } = useParams();
    const conteudoAtual = galeria && imagensGalery[galeria]
        ? imagensGalery[galeria]
        : {
            titulo: "Galeria Não Encontrada",
            imagens: [],
        };
    return (_jsxs(MainContainer, { children: [_jsx(SectionHeaders, { title: conteudoAtual.titulo }), _jsx(Container, { children: _jsx(S.SectionContentImage, { children: _jsx(ImageGalleryPage, { imagemData: conteudoAtual.imagens }) }) })] }));
}
export default GaleriaContent;
