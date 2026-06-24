import { useState, useEffect } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
const [editEmployee,setEditEmployee]=useState(null);
  const addEmployee = (employee) => {
    setEmployees([...employees, employee]);

  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
    
  };

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Employee Management System</h1>

      <EmployeeForm addEmployee={addEmployee} />

      <SearchBar search={search} setSearch={setSearch} />
<h3>Total Employees: {filteredEmployees.length}</h3>
      

      <EmployeeList
        employees={filteredEmployees}
        deleteEmployee={deleteEmployee}
        setEditEmployee={setEditEmployee}
      />
    </div>
  );
}

export default App;