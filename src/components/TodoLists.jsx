import { MdDelete, MdFileDownloadDone } from "react-icons/md";

export const TodoList = ({
  index,
  data,
  handleDelTodo,
  checked,
  handleCheckTodo,
}) => {
  return (
    <>
      <li className="flex justify-between items-center px-4 py-3 rounded-lg shadow-md bg-white border border-gray-200 hover:shadow-lg transition">
        <span
          className={`text-lg font-medium text-gray-700 ${
            checked ? "cross_line" : "remove_cross_line"
          }`}
        >
          {index + 1}. {data}
        </span>
        <div className="flex gap-3">
          <MdFileDownloadDone
            className="text-white bg-green-500 rounded-full p-1 w-8 h-8 cursor-pointer hover:bg-green-600 transition"
            onClick={() => handleCheckTodo(data)}
          />
          <MdDelete
            onClick={() => handleDelTodo(data)}
            className="text-white bg-red-500 rounded-full p-1 w-8 h-8 cursor-pointer hover:bg-red-600 transition"
          />
        </div>
      </li>
    </>
  );
};
