import React from 'react'
import { FaExclamation } from "react-icons/fa6";

const ToastWarning = ({ message }) => {
    return (
        <div className='bg-yellow text-black rounded-xl shadow-sm p-2 w-80 flex items-center gap-3'>
            <button className='bg-white rounded-lg w-9 h-9 flex justify-center items-center shadow'><FaExclamation className='text-yellow size-6' /></button>
            <div className=''>
                <p className='capitalize font-epilogue font-bold text-sm text-white'>Warning</p>
                <p className='capitalize font-epilogue text-xs text-white'>{message}</p>
            </div>
        </div>
    )
}

export default ToastWarning