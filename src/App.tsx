import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Filter from "./components/Filter/Filter";
import Popular from "./components/Popular/Popular";
import Section from "./components/Section/Section";
import "./App.css";

function App() {
  return (
    <div className="flex flex-col h-full bg-[#f4fbff] font-[sen]">
      <Header />
      <div className="flex flex-col flex-1 max-w-[1000px] justify-center m-auto w-full">
        <Filter />
        <Popular />
        <Section />
      </div>
      <Footer />
    </div>
  );
}

export default App;
