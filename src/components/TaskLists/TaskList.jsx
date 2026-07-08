import ActiveTask from "./ActiveTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";
import NewTask from "./NewTask";

const TaskList = ({ data }) => {
  return (
    <div
      id="taskList"
      className="flex-1 overflow-x-auto hide-scrollbar w-full flex items-center justify-start gap-6 flex-nowrap py-6 mt-10"
    >
      {[...data.tasks]
        .sort((a, b) => {
          const getPriority = (t) => {
            if (t.newTask) return 1;
            if (t.active) return 2;
            if (t.completed) return 3;
            if (t.failed) return 4;
            return 5;
          };
          return getPriority(a) - getPriority(b);
        })
        .map((e, index) => {
        if (e.newTask) {
          return <NewTask key={index} task={e} employeeName={data.name} />;
        }

        if (e.active) {
          return <ActiveTask key={index} task={e} employeeName={data.name} />;
        }

        if (e.completed) {
          return <CompleteTask key={index} task={e} employeeName={data.name} />;
        }

        if (e.failed) {
          return <FailedTask key={index} task={e} employeeName={data.name} />;
        }

        return null;
      })}
    </div>
  );
};

export default TaskList;
