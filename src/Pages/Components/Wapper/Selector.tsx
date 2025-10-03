interface Tselector {
  statusFilter: "all" | "pending" | "completed";
  setStatusFilter: React.Dispatch<
    React.SetStateAction<"all" | "pending" | "completed">
  >;
  priorityFilter: "all" | "low" | "medium" | "high";
  setPriorityFilter: React.Dispatch<
    React.SetStateAction<"all" | "low" | "medium" | "high">
  >;
}

function Selector({
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
}: Tselector) {
  return (
    <>
      <div className="flex justify-center  rounded-lg gap-5">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as any)}
          className="border text-rose-600 text-[12px] font-bold rounded-lg text-center outline-none  px-2 py-1"
        >
          <option className="" value="all">
            همه وضعیت‌ها
          </option>
          <option className="" value="pending">
            در انتظار
          </option>
          <option className="" value="completed">
            انجام شده
          </option>
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value as any)}
          className="border rounded-lg text-rose-600 text-[12px] font-bold outline-none text-center px-2 py-1"
        >
          <option value="all">همه اولویت‌ها</option>
          <option value="low">کم</option>
          <option value="medium">متوسط</option>
          <option value="high">زیاد</option>
        </select>
      </div>
    </>
  );
}

export default Selector;
