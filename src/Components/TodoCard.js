import React from "react";

function TodoCard(props) {
  const { todo, inputValue, setInputValue, handleChange, deleteTodo,displayTask } =
    props.action;
  return (
    <>
  <div className="d-flex justify-content-center align-items-center vh-100">
    <div className="col-3 text-center">
      <h1>To-do List</h1>

      <input
        onChange={(e) => setInputValue(e.target.value)}
        type="text"
        className="m-2 form-control"
        value={inputValue}
      />

      <button onClick={handleChange} className="btn btn-primary w-100 mb-3">
        Add
      </button>

      <ul className="list-unstyled">
        {displayTask}
      </ul>
    </div>
  </div>
</>

  );
}
export default TodoCard;
