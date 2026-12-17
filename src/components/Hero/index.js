import { jsx as _jsx } from "react/jsx-runtime";
import * as S from "./styles";
const Hero = ({ image, marginBottom, objectFit, descriptionHero }) => {
    return (_jsx(S.HeroContainer, { children: _jsx(S.ImgHero, { src: image, alt: descriptionHero, "$objectFit": objectFit, "$marginBottom": marginBottom }) }));
};
export default Hero;
