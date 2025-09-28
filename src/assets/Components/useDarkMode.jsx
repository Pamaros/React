import { useEffect, useState } from "react";

function useDarkMode() {
  const [isDark, setIsDark] = useState(() => {
    // read initial value from localStorage OR system preference

    //verifica se há alguma preferencia com a key theme na local storage.
    //essa preferencia será uma string the dark ou ligth
    const saved = localStorage.getItem("theme");

    //se encontrar algo salvo. converte o dark em true. é ai ficamos com um boolean
    if (saved) return saved === "dark";

    // fallback: system preference
    //se nao encontrar nada salvo, considera o dark.
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    if (isDark) {
      //aplica a classe de dark no root html
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      // se não remove a classe dark
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]); //cada vez que muda o boolean is Dark este useEffect executa

  return [isDark, setIsDark];
}

export default useDarkMode;
