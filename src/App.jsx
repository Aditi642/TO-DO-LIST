import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [notes, setNotes] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setNotes([
      ...notes,
      {
        text: task,
        crushed: false,
      },
    ]);

    setTask("");
  };


  const toggleCrush = (index) => {
    const updatedNotes = [...notes];

    updatedNotes[index].crushed = !updatedNotes[index].crushed;

    setNotes(updatedNotes);
  };



  const removeTask = (indexToRemove) => {

  const updatedNotes = notes.filter(
    (_, index) => index !== indexToRemove
  );

  setNotes(updatedNotes);

};

  return (
    <>
      <div className="todo-container">
        <h1 className="typing">TO DO LIST</h1>

        {/* Writing Area */}

        <div className="writing-area">
          <div className="todo-item">
            <span className="circle"></span>
            <input
              type="text"
              placeholder="Write your task..."
              value={task}
              onChange={(e) => setTask(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addTask();
                }
              }}
            />
          </div>

          <button className="add-btn" onClick={addTask}>
            PIN TASK
          </button>
        </div>

        {/* Sticky Notes Wall */}

        <div className="notes-wall">
          {notes.map((note, index) => (
            <div
              key={index}
              className={note.crushed ? "note crushed" : "note"}
              onClick={() => toggleCrush(index)}
            >
              <button
                className="delete-btn"
                onClick={(e) => {
                  e.stopPropagation();

                  removeTask(index);
                }}
              >
                ✕
              </button>

              {note.text}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
