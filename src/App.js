import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import Footer from "./components/Footer";
import Header from "./components/Header/Index";
import ScrollToTop from "./components/Hooks/ScrollToTop";
import Routes from "./routes/routes";
import Seo from "./components/Seo";
function App() {
    return (_jsxs(_Fragment, { children: [_jsx(ScrollToTop, {}), _jsx(Seo, {}), _jsx(Header, {}), _jsx(Routes, {}), _jsx(Footer, {})] }));
}
export default App;
