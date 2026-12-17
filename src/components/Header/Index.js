import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Container } from "../../styles";
import * as S from "./styles";
import { useState } from "react";
import ArrowDropDownRoundedIcon from "@mui/icons-material/ArrowDropDownRounded";
import ArrowDropUpRoundedIcon from "@mui/icons-material/ArrowDropUpRounded";
import { Menu, X } from "lucide-react";
import { subMenuData } from "../../data/subMenuData";
import { useScroll } from "../../context/contextScroll/useScroll";
import logoADQPAL from "../../assets/logo-adqpal.png";
function Header() {
    const [activeMenu, setActiveMenu] = useState(null);
    const [activeMenuMobile, setActiveMenuMobile] = useState(false);
    const { isActiveHeader, elementRefHeader } = useScroll();
    const toggleMobileMenu = () => setActiveMenuMobile((prev) => !prev);
    const handleMenuToggle = (index) => {
        setActiveMenu((prev) => (prev === index ? null : index));
    };
    const preventNavigationForSubmenu = (e, item) => {
        if (item.submenu && item.submenu.length > 0) {
            e.preventDefault();
        }
    };
    return (_jsxs(_Fragment, { children: [_jsx(S.Header, { "$isActiveHeader": isActiveHeader && !activeMenuMobile, ref: elementRefHeader, children: _jsx(Container, { children: _jsxs(S.Nav, { "aria-label": "Menu Principal", children: [_jsx("div", { className: "container-logo", children: _jsx(S.NavLink, { to: "/", children: _jsx("img", { src: logoADQPAL, alt: "foto logo" }) }) }), _jsxs(S.MenuDesktop, { role: "menu", children: [_jsx("li", { role: "menuitem", "aria-haspopup": "true", children: _jsx(S.NavLink, { to: "/", children: "Inicio" }) }), subMenuData.map((item, index) => {
                                        var _a;
                                        return (_jsxs("li", { role: "menuitem", "aria-haspopup": "true", "aria-expanded": activeMenu === index, onMouseEnter: () => handleMenuToggle(index), onMouseLeave: () => handleMenuToggle(null), children: [_jsxs("div", { className: "container-icon", children: [_jsx(S.NavLink, { to: item.link || "#", onClick: (e) => preventNavigationForSubmenu(e, item), children: item.label }), activeMenu === index ? (_jsx(ArrowDropUpRoundedIcon, {})) : (_jsx(ArrowDropDownRoundedIcon, {}))] }), _jsx(S.Submenu, { "$activeSub": activeMenu === index, "aria-label": `Submenu ${item.label}`, role: "menu", children: (_a = item.submenu) === null || _a === void 0 ? void 0 : _a.map((subItem, subIndex) => (_jsx("li", { role: "menuitem", children: _jsx(S.NavLink, { to: subItem.link, onClick: () => setActiveMenu(null), children: subItem.label }) }, subIndex))) })] }, item.id));
                                    })] }), _jsx(S.MenuMobile, { "$activeMenuMobile": activeMenuMobile, role: "menu", children: _jsxs(Container, { children: [_jsx("li", { role: "menuitem", "aria-haspopup": "true", children: _jsx(S.NavLink, { to: "/", onClick: toggleMobileMenu, children: "Inicio" }) }), subMenuData.map((item, index) => {
                                            var _a;
                                            return (_jsxs("li", { tabIndex: index, role: "menuitem", "aria-haspopup": "true", "aria-expanded": activeMenu === index, onClick: () => handleMenuToggle(activeMenu === index ? null : index), children: [_jsxs("div", { className: "container-icon", children: [_jsx(S.NavLink, { to: item.link || "#", onClick: (e) => {
                                                                    if (item.submenu) {
                                                                        e.preventDefault();
                                                                    }
                                                                }, children: item.label }), activeMenu === index ? (_jsx(ArrowDropUpRoundedIcon, { onClick: () => {
                                                                    handleMenuToggle(index);
                                                                } })) : (_jsx(ArrowDropDownRoundedIcon, { onClick: () => handleMenuToggle(null) }))] }), _jsx(S.Submenu, { "$activeSub": activeMenu === index, "aria-expanded": activeMenu === index, "aria-label": `Submenu ${item.label}`, role: "menu", children: (_a = item.submenu) === null || _a === void 0 ? void 0 : _a.map((subItem, subIndex) => (_jsx("li", { role: "menuitem", children: _jsx(S.NavLink, { to: subItem.link, onClick: toggleMobileMenu, children: subItem.label }) }, subIndex))) })] }, item.id));
                                        })] }) }), _jsx("button", { onClick: () => {
                                    setActiveMenuMobile(!activeMenuMobile);
                                    setActiveMenu(null);
                                }, "aria-expanded": activeMenuMobile, "aria-label": activeMenuMobile ? "Fechar menu mobile" : "Abrir menu mobile", title: activeMenuMobile ? "Fechar menu mobile" : "Abrir menu mobile", children: activeMenuMobile ? _jsx(X, { size: 30 }) : _jsx(Menu, { size: 30 }) })] }) }) }), _jsx(S.BackgroundOverlay, { "$activeMenuMobile": activeMenuMobile, onClick: () => {
                    setActiveMenuMobile(!activeMenuMobile);
                    setActiveMenu(null);
                } })] }));
}
export default Header;
