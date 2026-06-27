import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Filter from "./components/Filter/Filter";
import "./App.css";

function App() {
  return (
    <div className="flex flex-col h-screen bg-[#f4fbff] font-[sen]">
      <Header />
      <div className="flex-1 max-w-[1000px] justify-center m-auto w-full">
        <Filter />
      </div>
      <Footer />
    </div>
  );
}

export default App;
