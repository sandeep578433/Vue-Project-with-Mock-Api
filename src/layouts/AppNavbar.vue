<template>
  <header class="navbar-wrap">
    <nav class="navbar navbar-expand-md navbar-light custom-nav">
      <router-link class="navbar-brand brand-title" to="/"
        >Employee Manager</router-link
      >
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNav"
        aria-controls="mainNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div id="mainNav" class="collapse navbar-collapse">
        <ul class="navbar-nav ms-auto align-items-md-center gap-1">
          <li class="nav-item">
            <router-link class="nav-link" to="/employees">Employees</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/employees/add">Add Employee</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/employees/edit">Edit Employee</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/employees/delete">Delete Employee</router-link>
          </li>
        </ul>
      </div>
    </nav>
  </header>
</template>

<script>
export default {
  name: "AppNavbar",
};
</script>

<style scoped>
.navbar-wrap {
  position: sticky;
  top: 0;
  z-index: 10;
  padding: 1rem;
}

.custom-nav {
  max-width: 1100px;
  margin: 0 auto;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(8px);
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05);
  padding: 0.75rem 1.25rem;
  overflow: visible;
}

.navbar-collapse {
  background: transparent;
  border-radius: 0;
  margin-top: 0;
}

.brand-title {
  font-weight: 700;
  letter-spacing: -0.025em;
  color: var(--primary) !important;
  font-size: 1.25rem;
}

.nav-link {
  color: var(--muted) !important;
  font-weight: 600;
  margin-right: 0.75rem;
  padding: 0.5rem 0.75rem !important;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.nav-link:hover {
  color: var(--primary) !important;
  background: rgba(59, 130, 246, 0.05);
}

.router-link-exact-active.nav-link {
  color: var(--primary) !important;
  background: rgba(59, 130, 246, 0.1);
}

.navbar-toggler {
  position: relative;
  z-index: 15;
  pointer-events: auto !important;
  cursor: pointer;
  border: none;
  padding: 0.25rem 0.75rem;
}

.navbar-toggler:focus {
  box-shadow: none;
  outline: 2px solid var(--primary);
}

@media (max-width: 768px) {
  .navbar-collapse {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(8px);
    border-radius: 12px;
    margin-top: 0.5rem;
    padding: 0.5rem;
    border: 1px solid var(--border);
    box-shadow: var(--shadow-md);
  }
  .nav-link {
    margin-right: 0;
    margin-bottom: 0.25rem;
  }
  .navbar-toggler {
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: auto;
    cursor: pointer;
    z-index: 20;
  }
}
</style>
