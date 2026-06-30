function Input({
  type,
  placeholder,
  changeHandler,
}: {
  type: string;
  placeholder: string;
  changeHandler: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="bg-white py-[0.2em] px-[0.5em] my-[1em] flex-1 
      placeholder:text-[#CECECE] placeholder:text-[14px] 
      border border-solid border-[#F2F2F2] rounded-sm"
      onChange={changeHandler}
    />
  );
}

export default Input;
