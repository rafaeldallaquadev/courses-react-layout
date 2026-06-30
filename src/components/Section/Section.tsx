import Guide from "./Guide";
import FastCourse from "./FastCourse";

function Section() {
  return (
    <div className="flex justify-between mt-10 mb-30 gap-20">
      <Guide></Guide>
      <FastCourse></FastCourse>
    </div>
  );
}

export default Section;
