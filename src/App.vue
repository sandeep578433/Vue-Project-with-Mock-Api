<template>
  <div id="app">
    <AppNavbar />
    <main class="router-panel">
      <router-view />
    </main>
  </div>
</template>

<script>
import AppNavbar from "./layouts/AppNavbar.vue";

export default {
  name: "App",
  components: {
    AppNavbar,
  },
};
</script>

<style>
#app {
  font-family: "Manrope", "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  min-height: 100vh;
}
</style>
