import React, { useState, useEffect } from "react";

function Count() {

  const [list, setList] = useState(() => {
    const savedTask = localStorage.getItem("tasks");
    if (savedTask) {
      return JSON.parse(savedTask);
    } 
    else {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(list));
  }, [list]);

  const updateList = () => {
    const tasks = document.getElementById("newTask").value;
    if (tasks.trim() === "") {
      alert("Please enter a value");
      return;
    }
    document.getElementById("newTask").value = "";
    const newTask = {
      text: tasks,
      completed: false,
    };
    setList([...list, newTask]);
  };

  const removeTask = (index) => {
    setList(list.filter((_, i) => i !== index));
  };

  const toggleTask = (index) => {
    setList(
      list.map((task, i) =>
        i === index ? { ...task, completed: !task.completed } : task )
    );
  };
  const sortedList = [...list].sort((a, b) => a.completed - b.completed);
  return (
    <>
      <h1 className="main-heading">To-Do List ✏️</h1>
      <div className="form">
        <input className="textarea" id="newTask" type="text" placeholder="What needs to be done?"></input>
        <button className="buttons" onClick={updateList}> Add Task </button>
        <h1>Tasks: </h1>
        <ul>
          {sortedList.map((task, index) => (
            <li key={index} className={task.completed ? "completed" : ""} >
              <input type="checkbox" checked={task.completed} onChange={() => toggleTask(index)}></input>
              <span>{task.text}</span>
              <button className="deleteButton" onClick={() => removeTask(index)} >Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default Count;