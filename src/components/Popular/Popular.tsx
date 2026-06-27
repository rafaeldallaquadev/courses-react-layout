import PopularCard from "./PopularCard";

function Popular() {
  return (
    <div className="bg-white w-full flex-1">
      <h2 className="font-bold text-[#00a2f7] text-center mt-1">
        Os cursos mais buscados
      </h2>
      <div className="flex flex-1 justify-between mt-7">
        <PopularCard />
        <PopularCard />
        <PopularCard />
        <PopularCard />
      </div>
    </div>
  );
}

export default Popular;
