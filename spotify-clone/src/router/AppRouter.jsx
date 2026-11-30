import React from 'react'
import { BrowserRouter, Route,Routes } from 'react-router'
import Home from "../pages/Home"
import About from "../pages/About"
import Signup from "../pages/Signup"
import Signin from "../pages/Signin"
import Navbar from '../components/global/Navbar'
import AdminLayout from '../admin/AdminLayout'
import  Users  from '../admin/Users'
import Forms from '../admin/Forms'
import Dashboard from '../admin/Dashboard'
import ProductList from '../admin/ProductList'
import ProductDetails from '../admin/ProductDetails'


const AppRouter = () => {
  return (
    <BrowserRouter>
  <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="forms" element={<Forms />} />
          <Route path="product-list" element={<ProductList />} />
          <Route path="product/:id" element={<ProductDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter