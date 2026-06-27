function PopularCard() {
  return (
    <div className="flex flex-col justify-between border-2 border-[#00a2f7] rounded-sm p-3 w-[188px] h-[235px]">
      <img src="./react.png" alt="react" className="w-25 h-25 self-center" />
      <div>
        <h3 className="font-bold text-[12px] text-[#00a2f7]">
          Curso Completo de React
        </h3>
        <p className="text-[12px] text-[#00a2f7]">10h</p>
      </div>
      <button className="bg-[#00a2f7] rounded-sm font-[sen] font-bold text-white cursor-pointer p-1">
        Inscrever-se
      </button>
    </div>
  );
}

export default PopularCard;
