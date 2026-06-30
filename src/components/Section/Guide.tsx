import Button from "../layout/Button";

function Guide() {
  return (
    <div className="flex flex-col items-start h-full">
      <h3 className="text-[18px] font-bold text-[#00a2f7]">
        Pratique com projetos reais
      </h3>
      <p className="text-[16px] text-[#00a2f7] leading-5">
        Em vez de apenas ensinar teoria, focamos em código real para inspirar
        seu próximo projeto. Aprender não precisa ser chato.
      </p>
      <Button text="Ver biblioteca"></Button>
    </div>
  );
}

export default Guide;
