import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { prestacaoContas2024 } from "../../data/prestacaoContas2024";
export const items = [
    {
        id: 1,
        title: "2022",
        content: (_jsx(_Fragment, { children: prestacaoContas2024.map((item, index) => (_jsxs("div", { className: "container-content__item", children: [_jsx("header", { className: "accordion__content__header", children: _jsx("h5", { id: "accordion__content__month-february", className: "accordion__content__month", children: item.month }) }), _jsx("div", { id: "accordion__content__body-february", className: "accordion__content__body", "aria-labelledby": "accordion__content__month-february", role: "region", children: item.files.map((item, index) => (_jsx("ul", { className: "accordion__content__list", children: _jsx("li", { className: "accordion__content__list-item", children: _jsx("a", { className: "accordion__content__link", href: item.link, children: item.title }) }) }, index))) })] }, index))) })),
    },
    {
        id: 2,
        title: "2023",
        content: (_jsx(_Fragment, { children: prestacaoContas2024.map((item, index) => (_jsxs("div", { className: "container-content__item", children: [_jsx("header", { className: "accordion__content__header", children: _jsx("h5", { id: "accordion__content__month-february", className: "accordion__content__month", children: item.month }) }), _jsx("div", { id: "accordion__content__body-february", className: "accordion__content__body", "aria-labelledby": "accordion__content__month-february", role: "region", children: item.files.map((item, index) => (_jsx("ul", { className: "accordion__content__list", children: _jsx("li", { className: "accordion__content__list-item", children: _jsx("a", { className: "accordion__content__link", href: item.link, children: item.title }) }) }, index))) })] }, index))) })),
    },
    {
        id: 3,
        title: "2024",
        content: (_jsx(_Fragment, { children: prestacaoContas2024.map((item, index) => (_jsxs("div", { className: "container-content__item", children: [_jsx("header", { className: "accordion__content__header", children: _jsx("h5", { id: "accordion__content__month-february", className: "accordion__content__month", children: item.month }) }), _jsx("div", { id: "accordion__content__body-february", className: "accordion__content__body", "aria-labelledby": "accordion__content__month-february", role: "region", children: item.files.map((item, index) => (_jsx("ul", { className: "accordion__content__list", children: _jsx("li", { className: "accordion__content__list-item", children: _jsx("a", { className: "accordion__content__link", href: item.link, children: item.title }) }) }, index))) })] }, index))) })),
    },
];
