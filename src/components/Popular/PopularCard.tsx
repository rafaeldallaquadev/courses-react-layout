import Button from "../layout/Button";
import type { Course } from "../Types/Course";

function PopularCard({ course }: { course: Course }) {
  const { name, img, time, id } = course;

  return (
    <div
      className="flex flex-col justify-between border-2 border-[#00a2f7] rounded-sm p-3 w-[188px] h-[235px]"
      key={id}
    >
      <img src={img} alt="react" className="w-25 h-25 self-center" />
      <div>
        <h3 className="font-bold text-[12px] text-[#00a2f7]">{name}</h3>
        <p className="text-[12px] text-[#00a2f7]">{time}h</p>
      </div>
      <Button text="Inscrever-se"></Button>
    </div>
  );
}

export default PopularCard;
