import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as S from "./styles";
import { ChevronUp, ChevronDown, FileText } from "lucide-react";
function AccordionItem({ title, content, isActive = false, onClickHeader, }) {
    return (_jsxs(S.ContainerItem, { "$isActive": isActive, children: [_jsxs("button", { className: "container-header", onClick: onClickHeader, "aria-expanded": isActive, "aria-controls": `content-${title}`, id: `header-${title}`, children: [_jsxs("h3", { id: `header-${title}`, children: [_jsx(FileText, {}), title] }), _jsx("span", { className: "icon", children: isActive ? _jsx(ChevronUp, {}) : _jsx(ChevronDown, {}) })] }), _jsx("div", { className: "container-content", id: `content-${title}`, "aria-labelledby": `header-${title}`, children: content })] }));
}
export default AccordionItem;
