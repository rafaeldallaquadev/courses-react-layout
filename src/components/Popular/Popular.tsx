import type { Course } from "../Types/Course";
import PopularCard from "./PopularCard";

const courses: Course[] = [
  {
    name: "Curso de React.js",
    img: "./react.png",
    time: 9,
  },
  {
    name: "Fundamentos de Node.js",
    img: "./node.png",
    time: 9,
  },
  {
    name: "Fundamentos de Next.js",
    img: "./Next.png",
    time: 9,
  },
  {
    name: "Curso Completo de TailwindCSS",
    img: "./TailwindCSS.png",
    time: 9,
  },
];

function Popular() {
  return (
    <div className="bg-white w-full flex-1 py-5">
      <h2 className="font-bold text-[#00a2f7] text-center">
        Os cursos mais buscados
      </h2>
      <div className="flex flex-1 justify-between mt-7">
        {courses.map((course) => (
          <PopularCard course={course} />
        ))}
      </div>
    </div>
  );
}

export default Popular;
