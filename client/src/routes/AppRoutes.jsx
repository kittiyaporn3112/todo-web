import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Note from '../pages/Note'
import Calender from '../pages/Calender'
import NotFound from '../pages/NotFound'
import Layout from '../layouts/Layout'
import Login from '../pages/auth/Login'
import Register from '../pages/auth/Register'
import DetailNote from '../pages/DetailNote'


const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path='note' element={<Note />} />
                    <Route path='note/:id' element={<DetailNote />} />
                    <Route path='calender' element={<Calender />} />
                </Route>
                <Route path='login' element={<Login />} />
                <Route path='register' element={<Register />} />
                <Route path='*' element={<NotFound />} />
            </Routes>
        </BrowserRouter >
    )
}

export default AppRoutes