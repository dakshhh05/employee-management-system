import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";

const CreateTask = () => {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const { addTask } = useContext(AuthContext);

  const submitHandler = (e) => {
    e.preventDefault();

    const newTask = {
      taskTitle,
      taskDescription: description,
      taskDate,
      category,
      assignTo,
      active: false,
      newTask: true,
      completed: false,
      failed: false,
    };

    addTask(newTask);

    setTaskTitle("");
    setTaskDate("");
    setAssignTo("");
    setCategory("");
    setDescription("");
  };

  return (
    <div className="mt-10">
      <form
        onSubmit={submitHandler}
        className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md rounded-3xl p-6 md:p-8 flex flex-col lg:flex-row gap-8 border border-zinc-200 dark:border-zinc-800 shadow-xl"
      >
        {/* Left Section */}
        <div className="flex-1 space-y-5">
          <div>
            <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Task Title</label>
            <input
              type="text"
              placeholder="Make a UI Design"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white/80 dark:bg-zinc-800/80 px-4 py-3 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Date</label>
            <input
              type="date"
              value={taskDate}
              onChange={(e) => setTaskDate(e.target.value)}
              className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white/80 dark:bg-zinc-800/80 px-4 py-3 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Assign To</label>
            <input
              type="text"
              placeholder="Employee Name"
              value={assignTo}
              onChange={(e) => setAssignTo(e.target.value)}
              className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white/80 dark:bg-zinc-800/80 px-4 py-3 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Category</label>
            <input
              type="text"
              placeholder="Design, Development..."
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white/80 dark:bg-zinc-800/80 px-4 py-3 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex-1 flex flex-col">
          <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Description</label>

          <textarea
            rows={10}
            placeholder="Write task description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="flex-1 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white/80 dark:bg-zinc-800/80 px-4 py-3 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 outline-none resize-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300"
          ></textarea>

          <button
            type="submit"
            className="mt-6 w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 py-3 rounded-xl font-semibold text-white shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 active:scale-[0.98]"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
