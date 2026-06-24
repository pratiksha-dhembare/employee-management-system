function EmployeeItem({ employee, deleteEmployee,
  setEditEmployee}) {
  return (
    <div className="employee-card">
      <h3>{employee.name}</h3>
      <p>Role: {employee.role}</p>
      <p>Salary: ₹{employee.salary}</p>
<button onClick={()=>setEditEmployee(employee)}>
  Edit
</button>
      <button onClick={() => deleteEmployee(employee.id)}>
        Delete
      </button>
    </div>
  );
}

export default EmployeeItem;