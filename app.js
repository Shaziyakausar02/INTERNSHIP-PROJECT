import React from "react";
import "./style.css";

function App() {
  return (
    <div className="container">

      <header>
        <h1>HR Employee Management Tool</h1>
      </header>

      {/* Dashboard */}
      <section className="dashboard">

        <div className="card total">
          <h2 id="totalEmployees">0</h2>
          <p>Total Employees</p>
        </div>

        <div className="card active">
          <h2 id="activeEmployees">0</h2>
          <p>Active Employees</p>
        </div>

        <div className="card leave">
          <h2 id="leaveEmployees">0</h2>
          <p>On Leave</p>
        </div>

      </section>

      {/* Employee Form */}
      <section className="form-section">

        <input
          type="text"
          id="name"
          placeholder="Employee Name"
        />

        <input
          type="email"
          id="email"
          placeholder="Email"
        />

        <input
          type="text"
          id="department"
          placeholder="Department"
        />

        <input
          type="text"
          id="position"
          placeholder="Position"
        />

        <select id="status">
          <option value="Active">Active</option>
          <option value="On Leave">On Leave</option>
        </select>

        <button onClick={() => window.addEmployee()}>
          Add Employee
        </button>

      </section>

      {/* Search */}
      <input
        type="text"
        id="search"
        placeholder="Search Employee..."
        onKeyUp={() => window.searchEmployee()}
      />

      {/* Employee Table */}
      <table>

        <thead>

          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Position</th>
            <th>Status</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody id="employeeTable"></tbody>

      </table>

    </div>
  );
}

export default App;