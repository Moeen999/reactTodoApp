import { useState } from "react";

export const TodoForm = ({onAddTodo}) => {
  const [inputVal, setInputVal] = useState({});
  const handleInputChange = (value) => {
    setInputVal({id:value , content:value,checked:false});
  };
   
  const handleFormSubmit=(event)=>{
    event.preventDefault();
    onAddTodo(inputVal);
    setInputVal({id:"" ,content:"" ,checked:false});
  }
  return(
    <>
    <form
    onSubmit={handleFormSubmit}
    className="flex flex-col sm:flex-row items-center gap-3 mt-6 w-full max-w-md"
  >
    <input
      type="text"
      placeholder="Enter a Task..."
      value={inputVal.content}
      onChange={(e) => handleInputChange(e.target.value)}
      className="flex-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
    />
    <button
      type="submit"
      className="px-5 py-2 rounded-lg bg-green-500 hover:bg-green-600 transition text-white font-semibold shadow"
    >
      Add Task
    </button>
  </form>
    </>
  )
};
