import React from 'react'
import { NavLink, Outlet } from 'react-router'

const AdminLayout = () => {
  return (
    <div className="flex h-screen" >
<div className="flex flex-col p-4 w-1/5 bg-blue-100 h-full">
<NavLink to="/admin">Dashboard</NavLink>
<NavLink to="/admin/users">Users</NavLink>
<NavLink to="/admin/forms">Forms</NavLink>
<NavLink to="/admin/product-list">ProductList</NavLink>
</div>
<div classname="p-4 w-4/5">
    <Outlet />
    </div>
    </div>
  )
}

export default AdminLayout