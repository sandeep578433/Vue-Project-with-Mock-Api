<template>
  <div class="container page-wrap text-start">
    <h1 class="mb-3">Edit Employee</h1>
    <p class="text-muted mb-4">Select an employee from the list to update their information.</p>

    <EmployeeEditForm />
  </div>
</template>

<script>
import EmployeeEditForm from "@/components/EmployeeEditForm.vue";

export default {
  name: "EditEmployeeView",
  components: {
    EmployeeEditForm,
  },
};
</script>
