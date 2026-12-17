import { jsx as _jsx } from "react/jsx-runtime";
import AccordionItem from "./item";
import * as S from "./styles";
function Accordion({ items = [], onChangeActiveIndex, activeIndex }) {
    return (_jsx(S.ContainerAccordion, { children: items.map((item, index) => (_jsx(AccordionItem, Object.assign({ isActive: index === activeIndex, onClickHeader: () => onChangeActiveIndex(index) }, item), index))) }));
}
export default Accordion;
