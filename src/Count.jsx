import React, { useState, useEffect, useMemo } from "react";

function Count() {
 
  const [list, setList] = useState(() => {  // helps us update the states of the comp 
    const savedTask = localStorage.getItem("tasks"); 
    if (savedTask) {
      return JSON.parse(savedTask);
    } 
    else {
      return [];
    }
  });
  const [filter, setFilter] = useState("all")

  useEffect(() => {  // used to connect to some external comp 
    localStorage.setItem("tasks", JSON.stringify(list));
  }, [list]);

  const updateList = () => {
    const tasks = document.getElementById("newTasks").value;
    if (tasks.trim() === "") {
      alert("Please enter a value");
      return;
    }
    document.getElementById("newTasks").value = "";
    const newTask = {
      id: Date.now(),
      text: tasks,
      completed: false,
    };
    setList([...list, newTask]);
  };

  const removeTask = (id) => {
    setList(list.filter((task )=> task.id !== id));
  };

  const toggleTask = (id) => {
    setList(
      list.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task )
    );
  };
  const filteredList = useMemo(() => { // when you want the component to remember some value. 
    if(filter === "active"){ 
      return list.filter((task) => !task.completed); // returns incomplete tasks
    }
    if(filter === 'completed'){
      return list.filter((task) => task.completed); //returnd completed task
    }
    return list;  } ,
    [list,filter]);
    
    const taskCount= useMemo(()=> {
      const total= list.length;
      const completed= list.filter((task)=> task.completed).length;
      const active= total-completed;

      return {total, completed, active} ; },
      [list]
    );
  
  
  const sortedList = [...filteredList].sort((a, b) => a.completed - b.completed);
  return (
    <>
      <h1 className="main-heading">To-Do List ✏️</h1>
    <div className="inputArea">
        <input className="textarea" id="newTasks" type="text" placeholder="What needs to be done?"></input>
        <button className="taskbuttons" onClick={updateList}> Add Task </button>
        </div>
            <div className="filter-controls">
          <button className="buttons1 " onClick={() => setFilter("all")}>All</button>
          <button className="buttons1" onClick={() => setFilter("active")}>Active</button>
          <button className="buttons1" onClick={() => setFilter("completed")}>Completed</button>
      </div>
         <div className="form">
    
      <div className="task-counts">
          <span>Total: {taskCount.total}</span>
          <span>Active: {taskCount.active}</span>
          <span>Completed: {taskCount.completed}</span>
  </div>
        <h1>Tasks: </h1>
   <ul>
          {sortedList.map((task) => (
            <li key={task.id} className={task.completed ? "completed" : ""} >
              <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)}></input>
              <span>{task.text}</span>
              <button className="deleteButton" onClick={() => removeTask(task.id)} >Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default Count;