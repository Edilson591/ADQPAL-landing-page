import { jsx as _jsx } from "react/jsx-runtime";
import { ContainerPrincipal } from "./styles";
function MainContainer({ children, padding }) {
    return _jsx(ContainerPrincipal, { "$padding": padding, children: children });
}
export default MainContainer;
