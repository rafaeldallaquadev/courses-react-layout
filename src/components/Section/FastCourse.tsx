import Button from "../layout/Button";
function FastCourse() {
  return (
    <div className="bg-white p-3 w-[360px] rounded-sm border border-solid border-[#f2f2f2]">
      <h3 className="text-[16px] font-bold text-[#00a2f7]">Curso rápido</h3>
      <p className="text-[16px] text-[#00a2f7] leading-5">
        Cursos praticos de curta duração
      </p>
      <Button text="Assistir" negative />
    </div>
  );
}

export default FastCourse;
