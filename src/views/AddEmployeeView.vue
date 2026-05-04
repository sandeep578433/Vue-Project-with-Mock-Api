<template>
  <div class="container page-wrap text-start">
    <h1 class="mb-3">Add Employee</h1>
    <p class="text-muted mb-4">Register a new employee into the system by filling out their details.</p>

    <EmployeeForm />
  </div>
</template>

<script>
import EmployeeForm from "@/components/EmployeeForm.vue";

export default {
  name: "AddEmployeeView",
  components: {
    EmployeeForm,
  },
};
</script>
