var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import * as S from "./styles";
function ButtonLink(_a) {
    var { name, href, icon } = _a, rest = __rest(_a, ["name", "href", "icon"]);
    return (_jsx(S.ContainerButtonLink, { children: _jsxs(S.ButtonLink, Object.assign({ href: href, role: "link" }, rest, { children: [icon, name] })) }));
}
export default ButtonLink;
