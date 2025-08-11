import React, { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router';
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Shop_Detail from "./pages/Shop_Detail";

/* admin route */
import Login from './Admin/Login';
import Register from './Admin/Register';
import Dashboard from './Admin/Dashboard';
import Users from './Admin/Users';
import Categories from './Admin/Categories';
import Useradd from './Admin/Useradd';
import Protected from './Admin/protected';

function App() {
  const [ isSignedIn, setIsSignedIn ] = useState(()=> {
    /* if you want, user will be logged in until they logout*/
    //return localStorage.getItem("access_token") || false;
    /* if you want, user will be logged when they close the browser*/
    return sessionStorage.getItem("access_token") || false;
  });
   
  return (
    <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/shop_detail" element={<Shop_Detail />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
          
          {/* Admin route */}
          <Route path= {"/admin/dashboard"} element={
            <Protected  isSignedIn= {isSignedIn} >
              <Dashboard /> 
           </Protected>
           } />
          <Route path= {"/admin/user"} element={
            <Protected  isSignedIn= {isSignedIn} >
              <Users /> 
           </Protected>
           } />
           <Route path= {"/admin/categories"} element={
            <Protected  isSignedIn= {isSignedIn} >
              <Categories /> 
           </Protected>
           } />
          <Route path="/admin/add-user" element={<Useradd />} />
       
    </Routes>
    </>
  );
}

export default App;
