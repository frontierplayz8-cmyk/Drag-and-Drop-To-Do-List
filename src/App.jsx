import { useEffect } from "react";
import { useRef } from "react";
import { X } from "lucide-react";
import { useState } from "react";

const App = () => {
  const addtask = useRef(null);
  const inputref = useRef(null);
  const textarea = useRef(null);
  const col1 = useRef(null);
  const col2 = useRef(null);
  const col3 = useRef(null);
  const Randerer = useRef(true)
  let draggedElement = null;

  const [title, settitle] = useState();
  const [disc, setdisc] = useState();
  const [task, settask] = useState([]);
  const [progress, setprogress] = useState([]);
  const [done, setdone] = useState([]);

  useEffect(() => {
    if (Randerer.current) {
      Randerer.current = false
      return;
    }
    localStorage.setItem("task", JSON.stringify(task));
    localStorage.setItem("progress", JSON.stringify(progress));
    localStorage.setItem("done", JSON.stringify(done));
  }, [task, progress, done]);

  useEffect(() => {
      const t = JSON.parse(localStorage.getItem("task")) || [];
      const p = JSON.parse(localStorage.getItem("progress")) || [];
      const d = JSON.parse(localStorage.getItem("done")) || [];

      settask(t);
      setprogress(p);
      setdone(d);
  }, []);

  const handledragover1 = (e) => {
    e.preventDefault();
  };

  const handletododrop = (e) => {
    e.preventDefault();
    draggedElement.statusbar = "task";
    setprogress((prev) => prev.filter((t) => t.id !== draggedElement.id));
    setdone((prev) => prev.filter((t) => t.id !== draggedElement.id));
    settask((prev) => prev.filter((t) => t.id !== draggedElement.id));
    settask((prev) => [...prev, draggedElement]);
    col1.current.classList.remove("hover");
  };

  const handleprogresdrop = (e) => {
    e.preventDefault();
    draggedElement.statusbar = "progress";
    settask((prev) => prev.filter((t) => t.id !== draggedElement.id));
    setdone((prev) => prev.filter((t) => t.id !== draggedElement.id));
    setprogress((prev) => prev.filter((t) => t.id !== draggedElement.id));
    setprogress((prev) => [...prev, draggedElement]);
    col2.current.classList.remove("hover");
  };

  const handledonedrop = (e) => {
    e.preventDefault();
    draggedElement.statusbar = "done";
    settask((prev) => prev.filter((t) => t.id !== draggedElement.id));
    setprogress((prev) => prev.filter((t) => t.id !== draggedElement.id));
    setdone((prev) => prev.filter((t) => t.id !== draggedElement.id));
    setdone((prev) => [...prev, draggedElement]);
    col3.current.classList.remove("hover");
  };

  const handledragenter2 = (e) => {
    e.preventDefault();
    col2.current.classList.add("hover");
  };

  const handledragleave2 = (e) => {
    e.preventDefault();
    col2.current.classList.remove("hover");
  };

  const handledragenter3 = (e) => {
    e.preventDefault();
    col3.current.classList.add("hover");
  };

  const handledragleave3 = (e) => {
    e.preventDefault();
    col3.current.classList.remove("hover");
  };

  const handledragenter1 = (e) => {
    e.preventDefault();
    col1.current.classList.add("hover");
  };

  const handledragleave1 = (e) => {
    e.preventDefault();
    col1.current.classList.remove("hover");
  };

  const Addtasksection = () => {
    if (addtask.current) {
      addtask.current.style.display = "flex";
    }
  };

  const removetasksection = () => {
    if (addtask.current) {
      addtask.current.style.display = "none";
    }
  };

  const clearinput = () => {
    settitle("");
  };

  const cleartextarea = () => {
    setdisc("");
  };

  const createseparatetask = () => {
    if (!inputref.current.value) {
      settitle("Please Type Your Title");
    } else if (!textarea.current.value) {
      setdisc("Please Type Your Discription");
    } else if (inputref.current.value && textarea.current.value) {
      const newtask = {
        title: inputref.current.value,
        disc: textarea.current.value,
        id: crypto.randomUUID(),
        statusbar: "todo",
      };

      settask((prev) => [...prev, newtask]);

      removetasksection();
      clearinput();
      cleartextarea();
    }
  };

  const deletetask = (index) => {
    settask((prev) => prev.filter((_, i) => i !== index));
  };
  const deleteprog = (index) => {
    setprogress((prev) => prev.filter((_, i) => i !== index));
  };
  const deletedone = (index) => {
    setdone((prev) => prev.filter((_, i) => i !== index));
  };
  return (
    <main>
      <nav>
        <logo>
          <h2>Carivan</h2>
        </logo>
        <menu>
          <button onClick={Addtasksection}>Add New Task</button>
        </menu>
      </nav>
      <div style={{ display: "none" }} ref={addtask} className="taskadd">
        <div className="taskheader">
          <h1>Add Task</h1>
          <X style={{ cursor: "pointer" }} onClick={removetasksection} />
        </div>
        <div className="taskmid">
          <input
            ref={inputref}
            onClick={clearinput}
            type="text"
            placeholder="Enter Your Task Title"
            id="imput1"
          />
          <p style={{ fontFamily: "sans-serif" }}>{title}</p>
          <textarea
            type="text"
            onClick={cleartextarea}
            ref={textarea}
            placeholder="Enter Your Discription"
            id="textarea"
          />
          <p style={{ fontFamily: "sans-serif" }}>{disc}</p>
        </div>
        <div className="tasklower">
          <button onClick={createseparatetask} style={{ cursor: "pointer" }}>
            Save
          </button>
        </div>
      </div>
      <hero>
        <div
          ref={col1}
          onDragEnter={handledragenter1}
          onDragLeave={handledragleave1}
          onDragOver={handledragover1}
          onDrop={handletododrop}
          className="column1"
        >
          <header>
            <h2>To-Do</h2>
            <p className="count">{task.length}</p>
          </header>
          <div className="task-wrapper">
            {task.map((n, i) => (
              <div
                key={i}
                draggable={true}
                onDragStart={() => (draggedElement = n)}
                className="task"
              >
                <div className="title">
                  <h1>{n.title}</h1>
                </div>
                <div className="disc">
                  <p>{n.disc}</p>
                </div>
                <button
                  onClick={() => {
                    deletetask(i);
                  }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
        <div
          ref={col2}
          onDragEnter={handledragenter2}
          onDragLeave={handledragleave2}
          onDragOver={handledragover1}
          onDrop={handleprogresdrop}
          className="column2"
        >
          <header>
            <h2>In-progress</h2>
            <p className="count">{progress.length}</p>
          </header>
          <div className="task-wrapper">
            {progress.map((n, i) => (
              <div
                key={i}
                draggable={true}
                onDragStart={() => (draggedElement = n)}
                className="task"
              >
                <div className="title">
                  <h1>{n.title}</h1>
                </div>
                <div className="disc">
                  <p>{n.disc}</p>
                </div>
                <button
                  onClick={() => {
                    deleteprog(i);
                  }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
        <div
          ref={col3}
          onDragEnter={handledragenter3}
          onDragLeave={handledragleave3}
          onDragOver={handledragover1}
          onDrop={handledonedrop}
          className="column3"
        >
          <header>
            <h2>Done</h2>
            <p className="count">{done.length}</p>
          </header>
          <div className="task-wrapper">
            {done.map((n, i) => (
              <div
                key={i}
                draggable={true}
                onDragStart={() => (draggedElement = n)}
                className="task"
              >
                <div className="title">
                  <h1>{n.title}</h1>
                </div>
                <div className="disc">
                  <p>{n.disc}</p>
                </div>
                <button
                  onClick={() => {
                    deletedone(i);
                  }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </hero>
    </main>
  );
};

export default App;