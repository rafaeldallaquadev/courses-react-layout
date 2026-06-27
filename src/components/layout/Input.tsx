function Input({ type, placeholder }: { type: string; placeholder: string }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="bg-white py-[0.2em] px-[0.5em] my-[1em] flex-1 
      placeholder:text-[#CECECE] placeholder:text-[14px] 
      border border-solid border-[#F2F2F2] rounded-sm"
    />
  );
}

export default Input;
