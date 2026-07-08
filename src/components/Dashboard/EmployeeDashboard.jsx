import Header from "../others/Header.jsx";
import TaskNumber from "../others/TaskNumber.jsx";
import TaskList from "../TaskLists/TaskList.jsx";
import { motion } from "framer-motion";

const EmployeeDashboard = ({ data, onLogout }) => {

  if (!data) {
    return <h1>Loading...</h1>;
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-4 sm:p-6 md:p-8 lg:p-10 flex flex-col"
    >
      <Header onLogout={onLogout} data={data} />
      <TaskNumber data={data}/>
      <TaskList data={data}/>
    </motion.div>
  );
};

export default EmployeeDashboard;