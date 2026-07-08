
import { LogOut } from "lucide-react";

const Header = ({ data, onLogout }) => {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-medium text-zinc-600 dark:text-zinc-400">
          Hello, <br /> 
          <span className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
            {data?.name} 👋🏻
          </span>
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={onLogout}
          className="flex items-center gap-2 bg-red-500/10 text-red-600 dark:text-red-400 font-semibold px-5 py-3 rounded-xl hover:bg-red-500 hover:text-white transition-all duration-300"
        >
          <LogOut size={18} />
          <span>Log out</span>
        </button>
      </div>
    </div>
  );
};

export default Header;