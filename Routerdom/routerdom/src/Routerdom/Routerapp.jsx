import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Internship from '../pages/Internship'
import Placement from '../pages/Placement'
import Courses from '../pages/Courses'
import About from '../pages/About'

function Routerapp() {
  return (
    <div>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/internship" element={<Internship/>}/>
            <Route path="/placements" element={<Placement/>}/>
            <Route path="/courses" element={<Courses/>}/>
            <Route path="/abou" element={<About/>}/>
        </Routes>

    </div>
  )
}

export default Routerapp