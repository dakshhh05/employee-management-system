/* eslint-disable react-refresh/only-export-components */
import { useEffect, useState } from "react";
import { getLocalStorage, setLocalStorage } from "../utils/localStorage";
import { AuthContext } from "./AuthContext";

const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    if (!localStorage.getItem("employees")) {
      setLocalStorage();
    }

    const { employees, admin } = getLocalStorage();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUserData({ employees, admin });
  }, []);

  const addTask = (task) => {
    if (!userData) return;

    const updatedEmployees = userData.employees.map((emp) => {
      if (emp.name.toLowerCase() === task.assignTo.toLowerCase()) {
        return {
          ...emp,
          newTasks: emp.newTasks + 1,
          tasks: [...emp.tasks, task],
        };
      }

      return emp;
    });

    localStorage.setItem("employees", JSON.stringify(updatedEmployees));

    setUserData((prev) => ({
      ...prev,
      employees: updatedEmployees,
    }));
  };

  const updateTaskStatus = (employeeName, taskTitle, status) => {
    if (!userData) return;

    const updatedEmployees = userData.employees.map((emp) => {
      if (emp.name === employeeName) {
        let newTaskCount = emp.newTasks;
        let activeCount = emp.activeTasks;
        let completedCount = emp.completedTasks;
        let failedCount = emp.failedTasks;

        const updatedTasks = emp.tasks.map((t) => {
          if (t.taskTitle === taskTitle) {
            if (t.newTask) newTaskCount--;
            if (t.active) activeCount--;
            if (t.completed) completedCount--;
            if (t.failed) failedCount--;

            const newTaskStatus = { ...t, newTask: false, active: false, completed: false, failed: false };
            
            if (status === "active") {
              newTaskStatus.active = true;
              activeCount++;
            } else if (status === "completed") {
              newTaskStatus.completed = true;
              completedCount++;
            } else if (status === "failed") {
              newTaskStatus.failed = true;
              failedCount++;
            }
            return newTaskStatus;
          }
          return t;
        });

        return {
          ...emp,
          tasks: updatedTasks,
          newTasks: newTaskCount,
          activeTasks: activeCount,
          completedTasks: completedCount,
          failedTasks: failedCount
        };
      }
      return emp;
    });

    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
    setUserData((prev) => ({
      ...prev,
      employees: updatedEmployees,
    }));
  };

  return (
    <AuthContext.Provider
      value={{
        employees: userData?.employees || [],
        admin: userData?.admin || [],
        addTask,
        updateTaskStatus,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
