import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CardActions from "@mui/material/CardActions";
import * as S from "./styles";
function Cards({ imagem, titulo, subTitle, icon, height, paddingCard, }) {
    return (_jsxs(S.CardContainer, { role: "region", "aria-labelledby": "card-title", children: [_jsx("figure", { children: _jsx(S.CardImg, { src: imagem, alt: `Imagem de ${titulo}`, "$height": height || "240px" }) }), _jsxs(S.CardContents, { "$padding": paddingCard || "16px", children: [_jsxs(S.StyledTypography, { gutterBottom: true, variant: "h3", id: "card-title", children: [icon && _jsx("span", { "aria-hidden": "true", children: icon }), titulo] }), subTitle && (_jsx(Typography, { variant: "body2", color: "text.secondary", children: subTitle }))] }), subTitle && icon && (_jsx(CardActions, { children: _jsx(S.CustonButton, { size: "small", "aria-label": `Saiba mais sobre ${titulo}`, children: "Mais Informa\u00E7\u00F5es" }) }))] }));
}
export default Cards;
