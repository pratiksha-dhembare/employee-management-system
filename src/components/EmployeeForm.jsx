import { useState } from "react";

function EmployeeForm({ addEmployee }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [salary, setSalary] = useState("");

  const handleSubmit = () => {
    if (!name || !role || !salary) {
      alert("Please fill all fields");
      return;
    }

    addEmployee({
      id: Date.now(),
      name,
      role,
      salary,
    });

    setName("mayra");
    setRole("1");
    setSalary("40000");
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter Salary"
        value={salary}
        onChange={(e) => setSalary(e.target.value)}
      />

      <button onClick={handleSubmit}>Add Employee</button>
    </div>
  );
}

export default EmployeeForm;