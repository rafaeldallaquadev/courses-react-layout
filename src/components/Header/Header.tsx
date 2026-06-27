import "./Header.css";
import PremiumButton from "./PremiumButton";
import Logo from "./Logo";

function Header() {
  return (
    <div className="flex justify-between items-center w-full max-w-[1000px] mx-auto">
      <Logo />
      <PremiumButton />
    </div>
  );
}

export default Header;
