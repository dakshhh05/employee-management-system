
import Header from "../others/Header";
import CreateTask from "../others/CreateTask";
import AllTask from "../others/AllTask";
import { motion } from "framer-motion";

const AdminDashboard = ({ data, onLogout }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-4 sm:p-6 md:p-8 lg:p-10"
    >
      <Header onLogout={onLogout} data={data}/>
      <CreateTask />
      <AllTask />
    </motion.div>
  );
};

export default AdminDashboard;