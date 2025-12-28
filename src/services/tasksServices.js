const STORAGE_KEY = "tasks";

export const getTasks = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
};

export const saveTasks = (tasks) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

//  DELETE TASK
export const deleteTask = (tasks) => {
  const task = getTasks();            // get existing tasks
  const updatedTasks = tasks.filter(
    (task) => task.id !== task           // remove matching id
  );
  saveTasks(updatedTasks);             // save updated list
};
