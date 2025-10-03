import { useState } from "react";
import { useTaskcontext } from "../../Context/Task";
import Selector from "./Selector";
import Filteredtasks from "./Filteredtasks";

function Program() {
  const { program } = useTaskcontext();

  // state برای فیلتر
  const [statusFilter, setStatusFilter] = useState<
    "all" | "pending" | "completed"
  >("all");
  const [priorityFilter, setPriorityFilter] = useState<
    "all" | "low" | "medium" | "high"
  >("all");

  // فیلتر کردن لیست
    const filteredTasks = program?.filter((task) => {
      const statusOk = statusFilter === "all" || task.status === statusFilter;
      const priorityOk =
        priorityFilter === "all" || task.priority === priorityFilter;
      return statusOk && priorityOk;
    });

  return (
  <>
    <div className="p-5  flex flex-col gap-3">
  
      <Selector
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
      />
    
      <Filteredtasks filteredTasks={filteredTasks} />
    </div>
  </>
  );
}

export default Program;
