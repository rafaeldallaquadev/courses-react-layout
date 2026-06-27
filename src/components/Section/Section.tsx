import Guide from "./Guide";
import FastCourse from "./FastCourse";

function Section() {
  return (
    <div className="flex justify-between mt-10 mb-30 border-0">
      <Guide></Guide>
      <FastCourse></FastCourse>
    </div>
  );
}

export default Section;
