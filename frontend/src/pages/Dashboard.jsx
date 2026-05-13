import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

    const [tasks, setTasks] = useState([]);

    const [title, setTitle] = useState("");

    const [description, setDescription] =
        useState("");

    const [priority, setPriority] =
        useState("Low");

    const token = localStorage.getItem("token");

    const fetchTasks = async () => {

        try {

            const res = await axios.get(
                "http://localhost:8000/api/tasks",
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            setTasks(res.data);

        } catch(error){

            console.log(error);

        }

    };

    useEffect(() => {

        fetchTasks();

    }, []);

    const addTask = async () => {

        try {

            await axios.post(
                "http://localhost:8000/api/tasks",
                {
                    title,
                    description,
                    priority
                },
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            alert("Task Added");

            setTitle("");
            setDescription("");
            setPriority("Low");

            fetchTasks();

        } catch(error){

            alert(error.response?.data?.message);

        }

    };

    const deleteTask = async (id) => {

        try {

            await axios.delete(
                `http://localhost:8000/api/tasks/${id}`,
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            fetchTasks();

        } catch(error){

            console.log(error);

        }

    };

    const updateStatus = async (id) => {

        try {

            await axios.put(
                `http://localhost:8000/api/tasks/${id}`,
                {
                    status: "Completed"
                },
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            fetchTasks();

        } catch(error){

            console.log(error);

        }

    };

    return (

        <div
            style={{
                padding: "40px",
                fontFamily: "Arial"
            }}
        >

            <button
                onClick={()=>{
                    localStorage.removeItem("token");
                    window.location.href = "/";
                }}
                style={{
                    padding: "10px 15px",
                    marginBottom: "20px",
                    cursor: "pointer"
                }}
            >
                Logout
            </button>

            <h1>
                AI Task Dashboard
            </h1>

            <input
                type="text"
                placeholder="Task Title"
                value={title}
                onChange={(e)=>
                    setTitle(e.target.value)
                }
                style={{
                    width: "300px",
                    padding: "10px"
                }}
            />

            <br /><br />

            <textarea
                placeholder="Description"
                value={description}
                onChange={(e)=>
                    setDescription(e.target.value)
                }
                style={{
                    width: "300px",
                    padding: "10px",
                    height: "80px"
                }}
            />

            <br /><br />

            <select
                value={priority}
                onChange={(e)=>
                    setPriority(e.target.value)
                }
                style={{
                    width: "320px",
                    padding: "10px"
                }}
            >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
            </select>

            <br /><br />

            <button
                onClick={addTask}
                style={{
                    padding: "10px 20px",
                    cursor: "pointer"
                }}
            >
                Add Task
            </button>

            <hr
                style={{
                    marginTop: "30px",
                    marginBottom: "30px"
                }}
            />

            {
                tasks.map((task)=>(

                    <div
                        key={task._id}
                        style={{
                            border: "1px solid gray",
                            padding: "20px",
                            marginBottom: "20px",
                            borderRadius: "10px",
                            width: "500px"
                        }}
                    >

                        <h2>
                            {task.title}
                        </h2>

                        <p>
                            {task.description}
                        </p>

                        <p>
                            <strong>
                                Priority:
                            </strong>
                            {" "}
                            {task.priority}
                        </p>

                        <p>
                            <strong>
                                Category:
                            </strong>
                            {" "}
                            {task.category}
                        </p>

                        <p>
                            <strong>
                                Status:
                            </strong>
                            {" "}
                            {task.status}
                        </p>

                        <button
                            onClick={()=>
                                deleteTask(task._id)
                            }
                            style={{
                                padding: "10px",
                                cursor: "pointer"
                            }}
                        >
                            Delete
                        </button>

                        <button
                            style={{
                                padding: "10px",
                                marginLeft:"10px",
                                cursor:"pointer"
                            }}
                            disabled={
                                task.status ===
                                "Completed"
                            }
                            onClick={()=>
                                updateStatus(task._id)
                            }
                        >
                            {
                                task.status ===
                                "Completed"
                                ? "Completed"
                                : "Mark Completed"
                            }
                        </button>

                    </div>

                ))
            }

        </div>

    );

}

export default Dashboard;