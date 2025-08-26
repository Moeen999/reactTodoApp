import {  useState } from "react";
import {  RiTodoFill } from "react-icons/ri";
import { getData, setTododata } from "./LocalStorage";
import TimeComp from "./Timecomp";
import { TodoForm } from "./TodoForm";
import { TodoList } from "./TodoLists";
import { Footer } from "./TodoFooter";
const Todo = () => {
  const [tasks, setTasks] = useState(() => getData());

  const handleFormSubmit = (inputVal) => {
    const { id, content, checked } = inputVal;
    if (!content) {
      return alert("Cannot add empty Task!");
    }


    const isMatchingTask = tasks.find(
      (currTask) => currTask.content === content
    );
    if (isMatchingTask) return alert("Task already Exist!");
    setTasks((prevTask) => [...prevTask, { id, content, checked }]);
  };
 

  const handleDelTodo = (value) => {
    const updatedTasks = tasks.filter((currTask) => currTask.content !== value);
    setTasks(updatedTasks);
  };

  const handleClearAll = () => {
    setTasks([]);
  };

  const handleCheckTodo = (clickedTask) => {
    const updatedTasks = tasks.map((currTask) => {
      if (currTask.content === clickedTask) {
        return { ...currTask, checked: !currTask.checked };
      } else {
        return currTask;
      }
    });
    setTasks(updatedTasks);
  };

    setTododata(tasks);
    
    
  return (
    <>
      <section className="flex flex-col items-center justify-start min-h-screen w-full bg-gradient-to-br from-indigo-100 via-white to-indigo-200 py-10 px-4 pb-20">
        <div className="flex items-center gap-2 mb-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-600">
            KhaataPani
          </h1>
          <RiTodoFill className="text-4xl md:text-5xl text-indigo-500" />
        </div>

        <TimeComp />
        <TodoForm onAddTodo={handleFormSubmit} />

        <div className="mt-10 w-full max-w-lg">
          <ul className="space-y-4">
            {tasks.map((currTask, idx) => (
              <TodoList
                key={currTask.id}
                index={idx}
                data={currTask.content}
                checked={currTask.checked}
                handleDelTodo={handleDelTodo}
                handleCheckTodo={handleCheckTodo}
              />
            ))}
          </ul>

          {tasks.length > 0 && (
            <div className="flex justify-center mt-8 ">
              <button
                className="px-6 py-2 cursor-pointer  rounded-full bg-red-500 hover:bg-red-600 text-white font-semibold shadow-md transition"
                onClick={handleClearAll}
              >
                Clear All
              </button>
            </div>
          )}
        </div>
      </section>
      <Footer/>
    </>
  );
};

export default Todo;
