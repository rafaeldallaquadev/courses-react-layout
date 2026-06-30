import type { Course } from "../Types/Course";
import PopularCard from "./PopularCard";

function Popular({ search }: { search: string }) {
  const courses: Course[] = [
    {
      id: 1,
      name: "Curso de React.js",
      img: "./react.png",
      time: 9,
    },
    {
      id: 2,
      name: "Fundamentos de Node.js",
      img: "./node.png",
      time: 9,
    },
    {
      id: 3,
      name: "Fundamentos de Next.js",
      img: "./Next.png",
      time: 9,
    },
    {
      id: 4,
      name: "Curso Completo de TailwindCSS",
      img: "./TailwindCSS.png",
      time: 9,
    },
  ];

  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="bg-white w-full flex-1 py-5">
      <h2 className="font-bold text-[#00a2f7] text-center">
        Os cursos mais buscados
      </h2>
      <div className="grid grid-cols-4 gap-20 mt-7 p-1">
        {filteredCourses.map((course) => (
          <PopularCard course={course} key={course.id} />
        ))}
      </div>
    </div>
  );
}

export default Popular;
