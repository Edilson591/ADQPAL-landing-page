import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import * as S from "./styles";
function ImageGalleryPage({ imagemData }) {
    const [currentIndex, setCurrentIndex] = useState(null);
    const [visibleImages, setVisibleImages] = useState(8);
    const imagesinicial = imagemData.slice(0, visibleImages);
    const handleClose = () => setCurrentIndex(null);
    const handlePrev = () => {
        if (currentIndex !== null) {
            setCurrentIndex((prev) => prev === 0 ? imagesinicial.length - 1 : prev - 1);
        }
    };
    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            handleClose();
        }
    };
    const handleNext = () => {
        if (currentIndex !== null) {
            setCurrentIndex((prev) => prev === imagesinicial.length - 1 ? 0 : prev + 1);
        }
    };
    const handleMoreImage = () => {
        setVisibleImages((prev) => Math.min(prev + 10, imagemData.length));
    };
    return (_jsxs(S.PageContainer, { children: [_jsx(S.GalleryContainer, { children: imagesinicial.map((src, index) => (_jsx(S.Thumbnail, { src: src.url || "", alt: `Thumbnail ${index}`, onClick: () => setCurrentIndex(index) }, index))) }), visibleImages < imagemData.length && (_jsx(S.ContainerButton, { children: _jsx(S.ButtonMore, { onClick: handleMoreImage, children: "Veja mais" }) })), _jsxs(S.ModalOverlay, { "$isVisible": currentIndex !== null, onClick: handleOverlayClick, children: [_jsx(S.CloseButton, { onClick: handleClose, children: "\u00D7" }), _jsx(S.ModalContent, { children: currentIndex !== null && (_jsxs(_Fragment, { children: [_jsx(S.Image, { src: imagemData[currentIndex].url, alt: `Imagem ${currentIndex}` }), _jsx(S.PrevButton, { onClick: handlePrev, children: "<" }), _jsx(S.NextButton, { onClick: handleNext, children: ">" })] })) })] })] }));
}
export default ImageGalleryPage;
