import React from "react";
import { Task } from "./Task";

interface AppProvidersProps {
  children: React.ReactNode;
}

function Appprovider({ children }: AppProvidersProps) {
  return (
    <>
      <Task>{children}</Task>
    </>
  );
}

export default Appprovider;
