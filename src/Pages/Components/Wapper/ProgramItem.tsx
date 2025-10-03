import { BsFillTrashFill } from "react-icons/bs";
import { Tprogram, useTaskcontext } from "../../Context/Task";

interface TProgramitem {
  elem: Tprogram;
}

function ProgramItem({ elem }: TProgramitem) {
  const { removetask } = useTaskcontext();

  return (
    <>
      <div
        key={elem.id}
        className="flex flex-col fade-in gap-7  md:flex-row border-2 border-pink-400 shadow-purple-500  justify-between mx-auto items-center w-full lg:w-[85%]  bg-rose-200 rounded-xl shadow-md p-4"
      >
        {/* عنوان و توضیح */}
        <div className="flex  flex-col flex-wrap gap-2 text-center md:text-left">
          <input
            type="text"
            className=" text-lg text-center text-[13px] w-[150px] font-bold border-2 border-rose-300 rounded-lg text-gray-800"
            defaultValue={elem.title}
            onPointerDown={(e) => e.stopPropagation()}
          />

          <input
            className="text-sm  w-[150px]  text-gray-600 border-2 border-rose-300 text-center py-1 rounded-lg"
            defaultValue={elem.description}
            onPointerDown={(e) => e.stopPropagation()}
          />
        </div>

        {/* اولویت و وضعیت */}
        <div className="flex  gap-4 items-center">
          <span
            className={`px-2 py-1 rounded-lg text-xs ${
              elem.status === "completed"
                ? "bg-green-600 text-white"
                : "bg-gray-400 text-white"
            }`}
          >
            {elem.status}
          </span>
          <span
            className={`px-2 py-1 rounded-lg text-xs font-bold ${
              elem.priority === "high"
                ? "bg-red-500 text-white"
                : elem.priority === "medium"
                ? "bg-yellow-400 text-white"
                : "bg-green-400 text-white"
            }`}
          >
            {elem.priority}
          </span>
          {/* start */}

          <button
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => removetask(elem.id)}
            className="text-red-600 hover:text-red-800"
          >
            <BsFillTrashFill size={22} />
          </button>
        </div>

        {/* دکمه حذف */}
      </div>
    </>
  );
}

export default ProgramItem;
