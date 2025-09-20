import React, { useState } from 'react'
import Logo from '../../assets/logo.svg'
import TextInput from '../../component/form/TextInput'
import Button from '../../component/form/Button'
import { Link, useNavigate } from 'react-router-dom'
import useTodoAuth from '../../store/auth-store'
import Validation from '../../validation/authValidation'

const Register = () => {
    const actionRegister = useTodoAuth((s) => s.actionRegister)
    const navigate = useNavigate()
    const [error, setError] = useState({})
    const [form, setForm] = useState({
        username: '',
        password: ''
    })


    const hdlOnChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const hdlSubmit = (e) => {
        e.preventDefault()
        const validationErrors = Validation(form)
        setError(validationErrors)
        console.log("validationErrors:", validationErrors)
        //Object.keys ใช้ดึงชื่อ key ของ object ออกมาเป็น array
        if (Object.keys(validationErrors).length > 0) {
            // ถ้ามี error อย่างน้อย 1 ช่อง → return ออกเลย
            console.log("พบ error, ไม่ submit")
            return
        }
        console.log("ไม่มี error, เรียก actionRegister")
        actionRegister(form)
            .then((res) => {
                console.log(res.data)
                navigate('/login')
            })
            .catch((err) => console.log(err))
    }
    return (
        <div className='w-full h-screen flex justify-center items-center'>
            <div className=' bg-red px-20 py-10 rounded-2xl flex flex-col items-center'>
                <img src={Logo} width={70} />
                <h1 className='font-dokdo text-4xl text-white m5-5'>Hi, welcome to mims  </h1>
                <p className='mb-5 font-dokdo text-white text-xl'>We hope you enjoy using it 🎉</p>
                <form onSubmit={hdlSubmit} className='flex flex-col items-center'>
                    <TextInput
                        name='username'
                        type='text'
                        placeholder='Enter your username'
                        onChange={hdlOnChange}
                        w='w-70 md:w-sm mb-3'
                        error={error.username}
                    />
                    <TextInput
                        name='password'
                        type='password'
                        placeholder='Enter your password'
                        onChange={hdlOnChange}
                        w='w-70 md:w-sm'
                        error={error.password}
                    />
                    <Button
                        name='Register'
                        c='mt-10 w-40 bg-yellow'
                    />
                </form>
                <Link to='/login' className='font-epilogue text-sm underline underline-offset-4 mt-5'>Signin Account</Link>
            </div>
        </div>
    )
}

export default Register