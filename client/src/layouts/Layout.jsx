import React from 'react'
import { Outlet } from 'react-router';
import Sidebar from '../component/Sidebar'
import useTodoAuth from '../store/auth-store';
import Welcome from '../assets/welcome.svg'

const Layout = () => {
    const user = useTodoAuth((s) => s.user)
    return (
        <div className='flex h-screen p-5'>
            <Sidebar />
            <main className='flex-1 px-5 overflow-y-auto'>
                {
                    user ? <Outlet />
                        : <div className='flex justify-center'>
                            <img src={Welcome} />
                        </div>
                }

            </main>
        </div>
    )
}

export default Layout