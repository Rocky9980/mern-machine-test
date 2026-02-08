import { useEffect, useState } from "react";

function Agents() {
  const [agents, setAgents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: ""
  });

  const fetchAgents = async () => {
    const res = await fetch("/api/agents");
    const data = await res.json();
    setAgents(data);
  };

  useEffect(() => {
    fetchAgents();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addAgent = async (e) => {
    e.preventDefault();

    await fetch("/api/agents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    setForm({ name: "", email: "", mobile: "", password: "" });
    fetchAgents();
  };

  return (
    <div>
      <h2>Agents</h2>

      <form onSubmit={addAgent}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <br />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <br />
        <input name="mobile" placeholder="Mobile" value={form.mobile} onChange={handleChange} required />
        <br />
        <input name="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <br />
        <button>Add Agent</button>
      </form>

      <hr />

      <h3>Agent List</h3>
      <ul>
        {agents.map(agent => (
          <li key={agent._id}>
  {agent.name} - {agent.email}
  <button onClick={() => window.location.href = `/agents/${agent._id}/tasks`}>
    View Tasks
  </button>
</li>

        ))}
      </ul>
    </div>
  );
}

export default Agents;
