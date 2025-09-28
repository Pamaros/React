
import useDarkMode from "./useDarkMode";

function ButtonDarkMode() {
  const [isDark, setIsDark] = useDarkMode();

  return (
    <button className="nav-bar--button nav-bar--button--dark" onClick={() => setIsDark(!isDark)}> {isDark ? "☀️" : "🌙"}
      
    </button>
  );
}

export default ButtonDarkMode;
