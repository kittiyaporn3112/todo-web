import React, { useState } from 'react'
import Logo from '../../assets/logo.svg'
import TextInput from '../../component/form/TextInput'
import Button from '../../component/form/Button'
import { Link, useNavigate } from 'react-router-dom'
import useTodoAuth from '../../store/auth-store'
import Validation from '../../validation/authValidation'
import { useToast } from '../../toastContext/toastService'
import ToastSuccess from '../../component/toast/ToastSuccess'

const Login = () => {
    const navigate = useNavigate()
    const toast = useToast()
    const actionLogin = useTodoAuth((s) => s.actionLogin)
    const [error, setError] = useState({})
    const [form, setForm] = useState({
        username: '',
        password: '',
    })

    const hdlOnChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const hdlSubmit = (e) => {
        e.preventDefault()
        setError(Validation(form))
        actionLogin(form)
            .then(() => {
                toast.open(<ToastSuccess message='Welcome back!' />)
                navigate('/')
            })
            .catch((err) => console.log(err))

    }
    return (
        <div className='w-full h-screen flex justify-center items-center'>
            <div className=' bg-red px-20 py-10 rounded-2xl flex flex-col items-center'>
                <img src={Logo} width={70} />
                <h1 className='font-dokdo text-4xl text-white my-5'>Welcome Back !</h1>
                <form onSubmit={hdlSubmit} className='flex flex-col gap-3 items-center'>
                    <TextInput
                        name='username'
                        type='text'
                        placeholder='Enter your username'
                        onChange={hdlOnChange}
                        w='w-70 md:w-sm'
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
                        name='Signin'
                        c='mt-10 w-40 bg-yellow'
                    />
                </form>
                <Link to='/register' className='font-epilogue text-sm underline underline-offset-4 mt-5'>Create Account</Link>
            </div>
        </div>
    )
}

export default Login