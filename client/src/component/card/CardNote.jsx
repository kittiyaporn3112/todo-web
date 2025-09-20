import React from 'react'
import { FaStar } from "react-icons/fa";
import Progress from '../form/Progress';

const CardNote = ({ title, descriptin, percent }) => {
    return (
        <div className='w-70 bg-white border rounded-2xl p-5'>
            <div>
                <div className='flex justify-between mb-2'>
                    <h1 className='font-epilogue font-bold text-xl'>{title}</h1>
                    <FaStar className='text-yellow size-5' />
                </div>
                <p className='font-epilogue text-base text-gray-400 mb-5'>{descriptin}</p>
                <Progress percent={percent} />
            </div>
        </div>
    )
}

export default CardNote