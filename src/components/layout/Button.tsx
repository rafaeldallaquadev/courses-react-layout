function Button({
  text,
  negative = false,
}: {
  text: string;
  negative?: boolean;
}) {
  return (
    <button
      className={
        !negative
          ? `bg-[#00a2f7]
    text-white font-[sen] font-bold
      rounded-sm
      py-1 px-8 mt-2
      cursor-pointer
      transition-all duration-250 
      hover:bg-[#0081c7]`
          : `text-[#00a2f7] 
      border border-solid border-[#00a2f7] rounded-sm 
      font-[sen] font-bold bg-white 
      cursor-pointer 
      transition-all duration-250
      mt-2 py-1 px-8
      hover:bg-[#0081c7]
      hover:text-white`
      }
    >
      {text}
    </button>
  );
}

export default Button;
