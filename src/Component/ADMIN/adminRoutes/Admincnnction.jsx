import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Myadmin from '../adminCmpnts/Myadmin'

export default function Admincnnction() {
  return (
    <div>
        <Routes>
               <Route  path='/' element={<Myadmin/>}/>
        </Routes>
    </div>
  )
}
