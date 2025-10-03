import { useEffect, useState } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  arrayMove,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import { Tprogram } from "../../Context/Task";
import ProgramItem from "./ProgramItem";
interface TfilteredTasks {
  filteredTasks: Tprogram[];
}

// 🔹 Wrapper برای sortable شدن هر آیتم
function SortableWrapper({ elem }: { elem: Tprogram }) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: String(elem.id) });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  };

  return (
    <>
      <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
        <ProgramItem elem={elem} key={elem.id} />
      </div>
    </>
  );
}

function Filteredtasks({ filteredTasks }: TfilteredTasks) {
  const [items, setItems] = useState<string[]>(
    filteredTasks.map((t) => t.id.toString())
  );

  useEffect(() => {
    setItems(filteredTasks.map((t) => String(t.id)));
  }, [filteredTasks]);

  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setItems((prev) => {
        const oldIndex = prev.indexOf(String(active.id));
        const newIndex = prev.indexOf(String(over.id));
        return arrayMove(prev, oldIndex, newIndex);
      });
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={items} strategy={verticalListSortingStrategy}>
        <div className="flex flex-col gap-3">
          {items.map((elem1) => {
            const elem = filteredTasks.find(
              (task) => String(task.id) === elem1
            );
            if (!elem) return null;
            return <SortableWrapper key={elem.id} elem={elem} />;
          })}
        </div>
      </SortableContext>
    </DndContext>
  );
}

export default Filteredtasks;
