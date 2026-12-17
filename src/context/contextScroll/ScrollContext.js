import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { ScrollContext } from "./useScroll";
export const ScrollProvider = ({ children }) => {
    const [isActiveHeader, setIsActiveHeader] = useState(false);
    const elementRefSlide = useRef(null);
    const elementRefHeader = useRef(null);
    useEffect(() => {
        const handleScrollHeight = () => {
            var _a, _b;
            const slideHeight = ((_a = elementRefSlide.current) === null || _a === void 0 ? void 0 : _a.clientHeight) || 0;
            const headerHeight = !elementRefSlide.current
                ? ((_b = elementRefHeader.current) === null || _b === void 0 ? void 0 : _b.clientHeight) || 0
                : 0;
            const targetHeight = slideHeight || headerHeight;
            const windowHeight = window.scrollY;
            setIsActiveHeader(windowHeight < targetHeight && windowHeight !== 0);
        };
        window.addEventListener("scroll", handleScrollHeight);
        return () => {
            window.removeEventListener("scroll", handleScrollHeight);
        };
    }, []);
    return (_jsx(ScrollContext.Provider, { value: { isActiveHeader, elementRefSlide, elementRefHeader }, children: children }));
};
