<template>
  <div class="container page-wrap text-start">
    <h1 class="mb-3">Delete Employee</h1>
    <p class="text-muted mb-4">Permanently remove employee records from the system. This action cannot be undone.</p>

    <EmployeeDeleteTable />
  </div>
</template>

<script>
import EmployeeDeleteTable from "@/components/EmployeeDeleteTable.vue";

export default {
  name: "DeleteEmployeeView",
  components: {
    EmployeeDeleteTable,
  },
};
</script>
