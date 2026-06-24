import EmployeeItem from "./EmployeeItem";

function EmployeeList({ employees, deleteEmployee,
  setEditEmployee }) {
  if (employees.length === 0) {
    return <p>No Employees Added</p>;
  }

  return (
    <div>
      {employees.map((employee) => (
        <EmployeeItem
          key={employee.id}
          employee={employee}
          deleteEmployee={deleteEmployee}
          setEditEmployee={setEditEmployee}
        />
      ))}
    </div>
  );
}

export default EmployeeList;