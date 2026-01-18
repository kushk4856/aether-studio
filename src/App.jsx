import { DarkModeProvider } from "./context/DarkModeContext";
import DarkModeToggle from "./ui/DarkModeToggle";

function App() {
  return (
    <DarkModeProvider>
      <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-900 transition-colors duration-300">
        <div className="glass-panel p-8 rounded-xl max-w-md w-full text-center relative">
          <div className="absolute top-4 right-4">
            <DarkModeToggle />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
            Aether Studio
          </h1>
          <p className="text-slate-600 dark:text-slate-300">
            The High-Performance AI Content Engine.
          </p>
        </div>
      </div>
    </DarkModeProvider>
  );
}

export default App;
