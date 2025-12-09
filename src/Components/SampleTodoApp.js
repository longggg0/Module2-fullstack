import React, { useEffect, useState } from "react";

function SampleTodoApp() {
    const [todo, setTodo] = useState(["Math","Khmer","English"]) //setTodo use to update data
    console.log("todo :" , todo);
    const [inputValue, setInputValue] = useState(""); //Store text and update from Input field
    
    const displayTask = todo.map((item, index) => ( //todo.map() loops through each item
        <li key={index} className="mb-2"> 
            {index + 1}.{item}{" "}
            <button className="btn btn-danger" onClick={() => deleteTodo(index)}>Delete</button>
        </li>//Displays the task + a Delete button,deleteTodo(index) removes a specific task
    ));

    const handleChange = () => {
        if(inputValue.trim() === "") return;// ignore empty
        setTodo([...todo, inputValue]);
    };  // setInputValue(""); // clear input

    const deleteTodo = (index) => {
        const newTodo = [...todo]; //add data of todo
        newTodo.splice(index, 1); // delete index 1
        setTodo(newTodo); //update data from []...todo]
    }

    //load first time
    useEffect(() =>{
        const todos = JSON.parse(localStorage.getItem('item'))
        console.log("todos",todos);
        console.log("First time runner")
    },[])

    //run when state change
    useEffect(() =>{
        localStorage.setItem('Todo',JSON.stringify(todo))
    },[todo])


  return (
    <>
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="col-3 text-center">
          <h1>Todo App</h1>

          <input onChange={(e) => setInputValue(e.target.value)} type="text" className="m-2 form-control" value={inputValue} />
            
          <button onClick={handleChange}  className="btn btn-primary w-100 mb-3">
            Add
          </button>

          <ul className="list-unstyled">{displayTask}</ul>
        </div>
      </div>
    </>
  );
}
// onChange It triggers every time the user types something in the input box.
//(e) => setInputValue(e.target.value)
// e is the event object.
// e.target → the input element that triggered the event
// e.target.value → the current text in the input
// setInputValue(e.target.value) → updates the React state with whatever the user typed.

export default SampleTodoApp;
