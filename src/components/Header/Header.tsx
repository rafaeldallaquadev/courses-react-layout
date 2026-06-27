import Logo from "./Logo";
import Button from "../layout/Button";

function Header() {
  return (
    <div className="flex justify-between items-center w-full max-w-[1000px] mx-auto">
      <Logo />
      <Button text="Premium"></Button>
    </div>
  );
}

export default Header;
