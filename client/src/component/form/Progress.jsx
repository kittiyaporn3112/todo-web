import React from 'react'

const Progress = ({ percent, w }) => {
    return (
        <div className='w-full'>
            <div className='flex justify-between font-epilogue'>
                <p className='text-sm text-gray-400'>Progress</p>
                <p className='font-semibold text-sm text-red'>{percent}%</p>
            </div>
            <div className='relative h-2 rounded-sm bg-red/50'>
                <div style={{ width: percent + '%' }} className='h-2 rounded-sm bg-red'></div>
            </div>
        </div >
    )
}

export default Progress