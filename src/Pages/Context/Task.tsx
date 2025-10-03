import React, { createContext, useContext, ReactNode } from "react";
import { useLocalstorage } from "../hook/useLocalstorage";

interface TaskProps {
  children: ReactNode;
}

export interface Tprogram {
  id: number;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  status: "pending" | "completed";
}

interface TaskContextType {
  program: Tprogram[];
  Addnewtask: (
    title: string,
    description: string,
    priority: "low" | "medium" | "high"
  ) => void;
  removetask: (id: number) => void;
}

const Contexttask = createContext<TaskContextType | undefined>(undefined);

const useTaskcontext = (): TaskContextType => {
  const context = useContext(Contexttask);
  if (!context) {
    throw new Error("useTaskcontext must be used within a Task provider");
  }
  return context;
};

const Task: React.FC<TaskProps> = ({ children }) => {
  const [program, setprogram] = useLocalstorage<Tprogram[]>("Tprogram", []);

  const Addnewtask = (
    title: string,
    description: string,
    priority: "low" | "medium" | "high"
  ) => {
    if (!title.trim()) return;

    const newTask: Tprogram = {
      id: program.length + 1,
      title,
      description,
      priority,
      status: "pending", // پیش‌فرض
    };

    setprogram((prev) => [...prev, newTask]);
  };

  const removetask = (id: number) => {
    setprogram((elem) => elem.filter((elem) => elem.id !== id));
  };

  return (
    <Contexttask.Provider value={{ program, Addnewtask, removetask }}>
      {children}
    </Contexttask.Provider>
  );
};

export { Task, useTaskcontext };
