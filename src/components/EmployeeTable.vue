<template>
  <div class="card theme-card mt-3">
    <div class="card-body">
      <div class="table-responsive">
        <table class="table table-hover align-middle theme-table mb-0">
      <thead>
        <tr>
          <th>Id</th>
          <th>Name</th>
          <th>Salary</th>
          <th>Designation</th>
          <th>Department</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="employee in employees" :key="employee.id">
          <td>{{ employee.id }}</td>
          <td>{{ employee.name }}</td>
          <td>{{ employee.salary }}</td>
          <td>{{ employee.designation }}</td>
          <td>{{ employee.department }}</td>
        </tr>
      </tbody>
        </table>
      </div>
      <button class="btn btn-theme mt-3" @click="getData">Refresh</button>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "EmployeeTable",
  data() {
    return {
      employees: [],
    };
  },
  methods: {
    getData() {
      axios
        .get("https://69f8cb35f7044aa0103e7e8e.mockapi.io/employees")
        .then((res) => {
          this.employees = res.data;
        })
        .catch((err) => {
          console.log(err);
        });
    },
  },
  mounted() {
    this.getData();
  },
};
</script>
