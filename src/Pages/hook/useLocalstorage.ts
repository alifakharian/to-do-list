import { useEffect, useState } from "react";

export function useLocalstorage<T>(key: string, initialvalue: T) {
  const [value, setvalue] = useState<T>(() => {
    let localprogram = localStorage.getItem(key);
    if (localprogram != null) return JSON.parse(localprogram);
    else {
      return initialvalue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [value, key]);
  return [value, setvalue] as [typeof value, typeof setvalue];
}
