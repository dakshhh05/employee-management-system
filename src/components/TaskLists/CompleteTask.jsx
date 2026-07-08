import { motion } from "framer-motion";

const CompleteTask = ({ task }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ duration: 0.2 }}
      className="shrink-0 w-[380px] h-[400px] bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-6 shadow-xl text-white flex flex-col"
    >
      <div className="flex items-center justify-between">
        <span className="bg-orange-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
          {task.category}
        </span>

        <span className="text-sm text-white">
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
          className="w-full py-3 rounded-xl bg-orange-600 text-white font-semibold hover:bg-orange-700 active:scale-95 transition-all duration-200"
        >
          ✓ Completed
        </button>
      </div>

    </motion.div>
  );
};

export default CompleteTask;