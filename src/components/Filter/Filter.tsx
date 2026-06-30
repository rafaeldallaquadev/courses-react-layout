import { useState } from "react";
import Input from "../layout/Input";
import { FiSearch } from "react-icons/fi";

function Filter({ setSearch }: { setSearch: (value: string) => void }) {
  const [inputValue, setInputValue] = useState<string>("");

  function handleSearch() {
    setSearch(inputValue);
  }

  return (
    <div className="flex flex-col items-center mt-7">
      <h2 className="font-bold text-[#00a2f7] text-center">
        Busque o conteúdo que deseja assistir hoje
      </h2>
      <p className="text-[#00a2f7] text-center text-[12px]">
        Conteúdo exclusivo todos os dias
      </p>
      <div className="flex items-center gap-2 w-[40%]">
        <Input
          type="text"
          placeholder="Curso de react"
          changeHandler={(e) => {
            setInputValue(e.target.value);
          }}
        />
        <button
          className="bg-[#E1F4FF] text-[#00a2f7] p-[7px] rounded-sm cursor-pointer transition-all duration-500 hover:bg-[#B3E0FF]"
          onClick={handleSearch}
        >
          <FiSearch />
        </button>
      </div>
    </div>
  );
}

export default Filter;
