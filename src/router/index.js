import { createRouter, createWebHistory } from 'vue-router'
import EmployeeListView from '@/views/EmployeeListView.vue'
import AddEmployeeView from '@/views/AddEmployeeView.vue'
import EditEmployeeView from '@/views/EditEmployeeView.vue'
import DeleteEmployeeView from '@/views/DeleteEmployeeView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: EmployeeListView,
    meta: { title: 'Employees' }
  },
  {
    path: '/employees',
    name: 'EmployeeList',
    component: EmployeeListView,
    meta: { title: 'Employees' }
  },
  {
    path: '/employees/add',
    name: 'AddEmployee',
    component: AddEmployeeView,
    meta: { title: 'Add Employee' }
  },
  {
    path: '/employees/edit',
    name: 'EditEmployee',
    component: EditEmployeeView,
    meta: { title: 'Edit Employee' }
  },
  {
    path: '/employees/delete',
    name: 'DeleteEmployee',
    component: DeleteEmployeeView,
    meta: { title: 'Delete Employee' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title ? `${to.meta.title} - Employee Manager` : 'Employee Manager'
  next()
})

export default router;
