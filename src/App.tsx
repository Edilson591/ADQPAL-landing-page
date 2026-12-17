import Footer from "./components/Footer";
import Header from "./components/Header/Index";
import ScrollToTop from "./components/Hooks/ScrollToTop";
import Routes from "./routes/routes";
import Seo from "./components/Seo";

function App() {
  return (
    <>
      <ScrollToTop />
      <Seo />
      <Header />
      <Routes />
      <Footer />
    </>
  );
}

export default App;
