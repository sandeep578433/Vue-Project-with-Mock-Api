<template>
  <div class="container page-wrap text-start">
    <h1 class="mb-3">Employee List</h1>
    <p class="text-muted mb-4">View and manage all employee records fetched from the database.</p>

    <EmployeeTable />
  </div>
</template>

<script>
import EmployeeTable from "@/components/EmployeeTable.vue";

export default {
  name: "EmployeeListView",
  components: {
    EmployeeTable,
  },
};
</script>
