import React, {useState} from "react"

function Count(){

    const [list, setList]=  useState([])

    const updateList= () => {
        const tasks= document.getElementById('newTask').value;
        document.getElementById('newTask').value="";
        setList([ ...list,tasks])
    }

    const removeTask= (index) =>{
        setList(list.filter((_,i)=> i!==index))
    }

    return(
        <>
        
        <h1 className="main-heading">To-Do List ✏️</h1>
        <div className="form">
        <input className="textarea" id="newTask" type="text" placeholder="Enter new task" ></input>
        <button className="buttons" onClick={updateList}>Add Task</button>
        <h1>Tasks: </h1>
        <ul>
            {list.map((list,index) => <li key={index}>{list}
                <button className="deleteButton" onClick={() => removeTask(index)}>Delete</button>
            </li>)}
        </ul>
        </div>
        </>
    )
}

export default Count