export const setTododata = (tasks)=>{
   return localStorage.setItem("todoData", JSON.stringify(tasks));
}

export const getData = ()=>{
     const rawTodos = localStorage.getItem("todoData");
     try {
    return !rawTodos ? [] : JSON.parse(rawTodos);
  } catch {
    return [];
  }
}