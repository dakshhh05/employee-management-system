import { motion } from "framer-motion";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const ActiveTask = ({ task, employeeName }) => {
  const { updateTaskStatus } = useContext(AuthContext);
  return (
    <motion.div 
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ duration: 0.2 }}
      className="shrink-0 w-[380px] h-[400px] bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-6 shadow-xl text-white flex flex-col"
    >

      <div className="flex items-center justify-between">
        <span className="bg-white/20 text-white backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold">
          {task.category}
        </span>

        <span className="text-sm text-white">
          {task.taskDate}
        </span>
      </div>

      <div className="mt-6 flex-1">
        <h2 className="text-2xl font-bold leading-tight">
          {task.taskTitle}
        </h2>

        <p className="mt-3 text-sm opacity-90 leading-relaxed">
          {task.taskDescription}
        </p>
      </div>

      <div className="flex justify-between gap-3 mt-auto">
        <button 
          onClick={() => updateTaskStatus(employeeName, task.taskTitle, "completed")}
          className="flex-1 py-3 rounded-xl bg-green-600 text-white font-semibold active:scale-95 transition-all duration-200 hover:bg-green-700"
        >
          ✓ Completed
        </button>

        <button 
          onClick={() => updateTaskStatus(employeeName, task.taskTitle, "failed")}
          className="flex-1 py-3 rounded-xl bg-red-600 text-white font-semibold active:scale-95 transition-all duration-200 hover:bg-red-700"
        >
          ✖ Failed
        </button>
      </div>

    </motion.div>
  );
};

export default ActiveTask;