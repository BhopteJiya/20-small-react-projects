import { useContext } from "react";
import { ThemeContext } from "./ThemeContext"; 

const Toolbar = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
     <div
      className={`min-h-screen p-4 flex flex-col m-10 justify-around ${
        theme === "dark" ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      <p className="mb-4 text-xl font-semibold">Current theme: {theme}
        <h1>About Birds</h1>
        <p>birds are cute creature </p>
      </p>
      <button
        className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600 transition"
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      >
        Toggle Theme
      </button>
    </div>
  );
};

export default Toolbar;
