import { useDarkMode } from "../context/DarkModeContext";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi2";

function DarkModeToggle() {
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <button
      onClick={toggleDarkMode}
      className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
      aria-label="Toggle Dark Mode"
    >
      {isDarkMode ? (
        <HiOutlineSun className="w-6 h-6 text-yellow-400" />
      ) : (
        <HiOutlineMoon className="w-6 h-6 text-slate-600" />
      )}
    </button>
  );
}

export default DarkModeToggle;
