import { motion } from "framer-motion";

const FailedTask = ({ task }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ duration: 0.2 }}
      className="shrink-0 w-[380px] h-[400px] bg-gradient-to-br from-red-500 to-rose-600 rounded-3xl p-6 shadow-xl text-white flex flex-col"
    >
      <div className="flex items-center justify-between">
        <span className="bg-red-900 text-white text-xs font-semibold px-3 py-1 rounded-full">
          {task.category}
        </span>

        <span className="text-sm text-red-100 font-medium">
          {task.taskDate}
        </span>
      </div>

      <div className="mt-6 flex-1">
        <h2 className="text-2xl font-bold">
          {task.taskTitle}
        </h2>

        <p className="mt-3 text-sm opacity-90 leading-relaxed">
          {task.taskDescription}
        </p>
      </div>

      <div className="mt-8 mt-auto">
        <button
          className="w-full py-3 rounded-xl bg-red-700 text-white font-semibold active:scale-95 transition-all duration-200 hover:bg-red-800"
        >
          Failed
        </button>
      </div>

    </motion.div>
  );
};

export default FailedTask;