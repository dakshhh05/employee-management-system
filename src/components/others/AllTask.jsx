import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { motion } from "framer-motion";

const AllTask = () => {
  const authData = useContext(AuthContext);

  return (
    <div
      id="allTask"
      className="bg-white/50 dark:bg-[#1A1A1A]/50 backdrop-blur-md rounded-3xl mt-10 p-4 sm:p-6 shadow-xl border border-[#CCCCCC] dark:border-[#333333] h-[450px] flex flex-col"
    >
      {/* Header */}
      <div className="bg-[#E6E6E6] dark:bg-[#333333] text-[#666666] dark:text-[#B3B3B3] font-bold py-4 px-6 flex justify-between rounded-2xl text-sm sm:text-base md:text-lg mb-4 shadow-sm">
        <h2 className="w-1/5">Employee</h2>
        <h3 className="w-1/5 text-center">New</h3>
        <h5 className="w-1/5 text-center">Active</h5>
        <h5 className="w-1/5 text-center">Completed</h5>
        <h5 className="w-1/5 text-center">Failed</h5>
      </div>

      <div className="space-y-3 overflow-auto flex-1 hide-scrollbar pr-1">
        {authData && authData.employees && authData.employees.map((e) => {
          return (
            <motion.div
              key={e.id}
              whileHover={{ scale: 1.01, backgroundColor: "var(--hover-bg)" }}
              className="bg-white dark:bg-[#121212] py-3 px-4 flex justify-between items-center rounded-2xl border border-[#CCCCCC] dark:border-[#333333] text-sm sm:text-base md:text-lg shadow-sm transition-colors duration-300"
              style={{ '--hover-bg': '#1A1A1A' }}
            >
              <h2 className="w-1/5 text-[#1A1A1A] dark:text-[#E6E6E6] font-semibold truncate">
                {e.name}
              </h2>

              <h3 className="w-1/5 text-center text-blue-500 dark:text-blue-400 font-bold">
                {e.newTasks}
              </h3>

              <h5 className="w-1/5 text-center text-emerald-500 dark:text-emerald-400 font-bold">
                {e.activeTasks}
              </h5>

              <h5 className="w-1/5 text-center text-amber-500 dark:text-amber-400 font-bold">
                {e.completedTasks}
              </h5>

              <h5 className="w-1/5 text-center text-rose-500 dark:text-rose-400 font-bold">
                {e.failedTasks}
              </h5>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default AllTask;
