import React, { useEffect, useState } from 'react'
import Memo from '../../assets/memo.svg'
import Image from '../../assets/image.png'
import Setting from '../../assets/setting.svg'
import useTodoAuth from '../../store/auth-store'

const Profile = () => {
    const [time, setTime] = useState(new Date())
    const user = useTodoAuth((s) => s.user)

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date())
        }, 1000) // อัปเดตทุก 1 วินาที

        return () => clearInterval(interval) // เคลียร์ตอน component ถูก unmount
    }, [])

    return (
        <div className='flex flex-wrap gap-5'>
            <div className='flex-1 bg-red rounded-2xl p-3 w-30'>
                <div className='flex flex-col items-center gap-3 w-full'>
                    <img src={Memo} className='w-10' />
                    <span className='font-dokdo text-lg text-white'>{time.toLocaleTimeString()}</span>
                </div>
            </div>
            <div className='flex-10 bg-red rounded-2xl p-2'>
                <div className='flex h-full justify-between items-center pr-5'>
                    <div className='flex gap-5 items-center'>
                        <div className='w-25 h-full bg-white rounded-xl'>
                            <img src={Image} className='object-contain' />
                        </div>
                        <div>
                            <h1 className='font-dokdo font-medium text-6xl text-white'>Hi, {user.username}</h1>
                            <p className='font-dokdo text-xl text-white'>Let's start a good day !!</p>
                        </div>
                    </div>
                    <img src={Setting} />
                </div>
            </div>
        </div>

    )
}

export default Profile