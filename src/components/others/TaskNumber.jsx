import { motion } from "framer-motion";

const TaskNumber = ({ data }) => {
  const cardVariants = {
    hover: { scale: 1.05, y: -5, transition: { duration: 0.2 } },
    tap: { scale: 0.95 },
  };

  return (
    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
      <motion.div 
        variants={cardVariants} whileHover="hover" whileTap="tap"
        className="rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 px-6 py-8 shadow-lg shadow-blue-500/20 text-white"
      >
        <h2 className="text-4xl font-bold">{data.newTasks}</h2>
        <h3 className="mt-2 text-xl font-medium opacity-90">New Task</h3>
      </motion.div>

      <motion.div 
        variants={cardVariants} whileHover="hover" whileTap="tap"
        className="rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 px-6 py-8 shadow-lg shadow-emerald-500/20 text-white"
      >
        <h2 className="text-4xl font-bold">{data.activeTasks}</h2>
        <h3 className="mt-2 text-xl font-medium opacity-90">Active Task</h3>
      </motion.div>

      <motion.div 
        variants={cardVariants} whileHover="hover" whileTap="tap"
        className="rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 px-6 py-8 shadow-lg shadow-orange-500/20 text-white"
      >
        <h2 className="text-4xl font-bold">{data.completedTasks}</h2>
        <h3 className="mt-2 text-xl font-medium opacity-90">Completed Task</h3>
      </motion.div>

      <motion.div 
        variants={cardVariants} whileHover="hover" whileTap="tap"
        className="rounded-2xl bg-gradient-to-br from-red-500 to-rose-600 px-6 py-8 shadow-lg shadow-red-500/20 text-white"
      >
        <h2 className="text-4xl font-bold">{data.failedTasks}</h2>
        <h3 className="mt-2 text-xl font-medium opacity-90">Failed Task</h3>
      </motion.div>
    </div>
  );
};

export default TaskNumber;