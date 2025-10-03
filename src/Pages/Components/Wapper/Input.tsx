import { useForm } from "react-hook-form";
import { useTaskcontext } from "../../Context/Task";

interface FormValues {
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
}

function Input() {
  const { Addnewtask } = useTaskcontext();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {
    Addnewtask(data.title, data.description, data.priority);
    reset();
  };

  return (
    <>
      <h1 className="text-center pt-5 mx-auto text-[35px] tracking-[4px] font-black text-rose-700">
        Add To Do List
      </h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col md:flex-row justify-center  items-center gap-3 p-5">
          {/* عنوان */}
          <input
            {...register("title", { required: "عنوان الزامی است" })}
            className="w-full md:w-[200px] text-gray-700 bg-slate-200 text-center font-semibold text-sm border-2 border-rose-200 rounded-lg px-4 py-2 focus:outline-none"
            placeholder="عنوان وظیفه"
          />

          {/* توضیح */}
          <input
            {...register("description")}
            className="w-full md:w-[300px] text-gray-700 bg-slate-200 text-center font-semibold text-sm border-2 border-rose-200 rounded-lg px-4 py-2 focus:outline-none"
            placeholder="توضیح وظیفه"
          />

          {/* اولویت */}
          <select
            {...register("priority")}
            className="w-full text-rose-600 text-[13px] md:w-[150px]  bg-slate-200 text-center font-semibold text-sm border-2 border-rose-200 rounded-lg px-4 py-2 focus:outline-none"
          >
            <option value="low">کم</option>
            <option value="medium">متوسط</option>
            <option value="high">زیاد</option>
          </select>

          {/* دکمه */}
          <button
            type="submit"
            className="btn-button w-[150px] bg-rose-400 text-white rounded-lg px-4 py-2"
          >
            اضافه کردن
          </button>
        </div>

        {/* نمایش خطا */}
        <p className="text-center text-[13px] mt-3 font-extrabold text-red-500">
          {errors.title?.message}
        </p>
      </form>
    </>
  );
}

export default Input;
