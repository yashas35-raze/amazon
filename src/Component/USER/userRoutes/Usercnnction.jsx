import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from '../userCmpnts/Login.jsx';
import R from '../userCmpnts/R.jsx'
import Home from '../userCmpnts/Home.jsx';


export default function Usercnnction() {
  return (
    <div>
      <Routes>
        <Route index element={<Login/>} />
        <Route path="R" element={<R/>} />
        <Route path="Home" element={<Home/>} />
       
      </Routes>
    </div>
  );
}
