import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../assets/logo.svg'
import Dashboard from '../assets/dashboard.svg'
import Note from '../assets/note.svg'
import Calender from '../assets/calender.svg'
import Signout from '../assets/signout.svg'
import Signin from '../assets/signin.svg'
import useTodoAuth from '../store/auth-store'

const Sidebar = () => {
    const user = useTodoAuth((s) => s.user)
    const logout = useTodoAuth((s) => s.actionLogout)
    return (
        <aside className=' bg-red w-fit md:w-60 rounded-2xl p-5 flex flex-col'>
            <Link to='/' className='flex gap-5 items-center mb-10'>
                <img src={Logo} />
                <h1 className='hidden md:block font-dokdo text-5xl text-white'>mims.</h1>
            </Link>
            <div className='flex-1'>
                <div className='flex flex-col gap-10 '>
                    <Link to='/' className='flex gap-8'>
                        <div className='relative inline-block group'>
                            <img src={Dashboard} />
                            <div
                                className="md:hidden absolute left-7 top-1/2 z-20 ml-3 -translate-y-1/2 border border-none rounded-sm bg-white py-2 px-4 text-xs text-red font-medium font-epilogue transition-opacity duration-300 opacity-0 group-hover:opacity-100 shadow"
                            >
                                <span
                                    className="absolute -left-1 top-1/2 -z-10 h-2 w-2 -translate-y-1/2 rotate-45  bg-white"></span>
                                Dashboard
                            </div>
                        </div>
                        <h3 className='hidden md:block font-dokdo font-medium text-xl text-white'>Dashboard</h3>
                    </Link>
                    <Link to='/note' className='flex gap-8'>
                        <div className='relative inline-block group'>
                            <img src={Note} />
                            <div
                                className="md:hidden absolute left-7 top-1/2 z-20 ml-3 -translate-y-1/2 border border-none rounded-sm bg-white py-2 px-4 text-xs text-red font-medium font-epilogue transition-opacity duration-300 opacity-0 group-hover:opacity-100 shadow"
                            >
                                <span
                                    className="absolute -left-1 top-1/2 -z-10 h-2 w-2 -translate-y-1/2 rotate-45  bg-white"></span>
                                Tasks
                            </div>
                        </div>
                        <h3 className='hidden md:block font-dokdo font-medium text-xl text-white'>Tasks</h3>
                    </Link>
                    <Link to='/calender' className='flex gap-8'>
                        <div className='relative inline-block group'>
                            <img src={Calender} />
                            <div
                                className="md:hidden absolute left-7 top-1/2 z-20 ml-3 -translate-y-1/2 border border-none rounded-sm bg-white py-2 px-4 text-xs text-red font-medium font-epilogue transition-opacity duration-300 opacity-0 group-hover:opacity-100 shadow"
                            >
                                <span
                                    className="absolute -left-1 top-1/2 -z-10 h-2 w-2 -translate-y-1/2 rotate-45  bg-white"></span>
                                Carlender
                            </div>
                        </div>
                        <h3 className='hidden md:block font-dokdo font-medium text-xl text-white'>Calender</h3>
                    </Link>
                </div>
            </div>
            {
                user
                    ? (
                        <div className='flex gap-8' onClick={() => logout()}>
                            <div className='relative inline-block group'>
                                <img src={Signout} />
                                <div
                                    className="md:hidden absolute left-7 top-1/2 z-20 ml-3 -translate-y-1/2 border border-none rounded-sm bg-white py-2 px-4 text-xs text-red font-medium font-epilogue transition-opacity duration-300 opacity-0 group-hover:opacity-100 shadow"
                                >
                                    <span
                                        className="absolute -left-1 top-1/2 -z-10 h-2 w-2 -translate-y-1/2 rotate-45  bg-white"></span>
                                    Signout
                                </div>
                            </div>
                            <h3 className='hidden md:block font-dokdo font-medium text-xl text-white'>Signout</h3>
                        </div>
                    )

                    : (
                        <Link to='login' className='flex gap-8'>
                            <div className='relative inline-block group'>
                                <img src={Signin} />
                                <div
                                    className="md:hidden absolute left-7 top-1/2 z-20 ml-3 -translate-y-1/2 border border-none rounded-sm bg-white py-2 px-4 text-xs text-red font-medium font-epilogue transition-opacity duration-300 opacity-0 group-hover:opacity-100 shadow"
                                >
                                    <span
                                        className="absolute -left-1 top-1/2 -z-10 h-2 w-2 -translate-y-1/2 rotate-45  bg-white"></span>
                                    Signin
                                </div>
                            </div>
                            <h3 className='hidden md:block font-dokdo font-medium text-xl text-white'>Signin</h3>
                        </Link>
                    )
            }
        </aside >
    )
}

export default Sidebar