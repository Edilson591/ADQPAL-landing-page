import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import ButtonLink from "../Button";
import * as S from "./styles";
function CardHover({ image, title, description, link, name }) {
    return (_jsx("article", { "aria-labelledby": `${title}-heading`, role: "group", children: _jsx(S.ContainerWrapper, { children: _jsxs(S.CardHoverContent, { children: [_jsx(S.CardImage, { src: image, alt: `Imagem representando ${title}`, role: "img" }), _jsxs(S.CardInfo, { children: [_jsx(S.CardTitle, { id: `${title}-heading`, children: title }), _jsx(S.CardDescription, { children: description }), _jsx(ButtonLink, { name: name || "Saiba Mais", href: link, "aria-label": `Saiba mais sobre ${title}`, rel: "noopener noreferrer" })] })] }) }) }));
}
export default CardHover;
