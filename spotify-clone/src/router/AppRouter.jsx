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
            <Route path="/home" element={<Home />}></Route>
            <Route path="/about" element={<About />}></Route>
            <Route path="/signup" element={<Signup />}></Route>
            <Route path="/signin" element={<Signin />}></Route>
            

            
        </Routes>
        <Routes>
          <Route path="/admin" element={<AdminLayout/>}>
          <Route index element={<Dashboard/>}></Route>
          <Route path="users" element={<Users />}></Route>
          <Route path="forms" element={<Forms />}></Route>
          <Route path="product-list" element={<ProductList />}></Route>
          <Route path="product/:id" element={<ProductDetails />}></Route>
          </Route>
        </Routes>
    </BrowserRouter>
  )
}

export default AppRouter