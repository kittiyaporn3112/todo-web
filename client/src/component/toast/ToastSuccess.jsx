import React from 'react'
import { FaCheck } from "react-icons/fa6";

const ToastSuccess = ({ message }) => {
    return (
        <div className='bg-[#DAEF49] text-black rounded-xl shadow-sm p-2 w-80 flex items-center gap-3'>
            <button className='bg-white rounded-lg w-9 h-9 flex justify-center items-center shadow'><FaCheck className='text-[#DAEF49] size-6' /></button>
            <div className=''>
                <p className='capitalize font-epilogue font-bold text-sm text-white'>Success</p>
                <p className='capitalize font-epilogue text-xs text-white'>{message}</p>
            </div>
        </div>
    )
}

export default ToastSuccess