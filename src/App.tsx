import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import "./App.css";

function App() {
  return (
    <div className="flex flex-col h-screen bg-[#f4fbff]">
      <Header />
      <div className="flex-1 max-w-[1000px] bg-[#000] m-auto w-full"></div>
      <Footer />
    </div>
  );
}

export default App;
