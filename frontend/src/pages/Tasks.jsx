import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Tasks() {
  const { id } = useParams();
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch(`/api/agents/${id}/tasks`)
      .then(res => res.json())
      .then(data => setTasks(data));
  }, [id]);

  return (
    <div>
      <h2>Agent Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks assigned</p>
      ) : (
        <table border="1">
          <thead>
            <tr>
              <th>First Name</th>
              <th>Phone</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map(task => (
              <tr key={task._id}>
                <td>{task.firstName}</td>
                <td>{task.phone}</td>
                <td>{task.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Tasks;
