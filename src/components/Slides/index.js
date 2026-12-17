import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Navigation, Pagination, Scrollbar, A11y, Autoplay, EffectFade, } from "swiper/modules";
import * as S from "./styles";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { useScroll } from "../../context/contextScroll/useScroll";
import { slideData } from "../../assets/imagens slide/slideData";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import "swiper/css/effect-fade";
import { Link } from "react-router-dom";
function ContainerCarrossel() {
    const [progress, setProgress] = useState(0);
    const autoplayDelay = 10000;
    const progressInterval = useRef(0);
    const { elementRefSlide } = useScroll();
    const resetProgress = () => {
        setProgress(0);
        clearInterval(progressInterval.current);
        progressInterval.current = setInterval(() => {
            setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
        }, autoplayDelay / 100);
    };
    useEffect(() => {
        resetProgress();
        return () => clearInterval(progressInterval.current);
    }, []);
    return (_jsxs(S.ContainerSlide, { ref: elementRefSlide, children: [_jsx(Swiper, { modules: [
                    Navigation,
                    Pagination,
                    Scrollbar,
                    A11y,
                    Autoplay,
                    EffectFade,
                ], effect: "fade", fadeEffect: { crossFade: true }, speed: 700, spaceBetween: 0, slidesPerView: 1, navigation: true, pagination: { clickable: true }, scrollbar: { draggable: true }, autoplay: {
                    delay: autoplayDelay,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }, onSlideChange: () => resetProgress(), children: slideData.map((item) => (_jsx(SwiperSlide, { children: _jsx(Link, { to: item.link || "#", children: _jsx(S.SlideMedia, { "$backgroundImage": item.imageLarge, "$contain": item.contain, children: _jsxs("picture", { children: [_jsx("source", { srcSet: item.imageLarge, media: "(min-width: 1200px)" }), _jsx("source", { srcSet: item.imagemMedium, media: "(min-width: 768px)" }), _jsx(S.SlideImage, { src: item.imagemSmall || item.imagemMedium, alt: item.title, loading: "lazy", className: "slide-item", "$contain": item.contain })] }) }) }) }, item.id))) }), _jsx(S.ProgressBar, { "$progress": progress })] }));
}
export default ContainerCarrossel;
