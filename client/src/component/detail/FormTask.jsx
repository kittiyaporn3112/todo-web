import React from 'react'
import ThreeDot from '../form/ThreeDot'

const FormTask = ({ onChange, status, value, error, onDelete
}) => {
    return (
        <div className='bg-white shadow rounded-xl h-15 p-5 flex justify-between'>
            <div className='flex items-center gap-5 bg-'>
                <input
                    type='checkbox'
                    name='status'
                    checked={status === 'check'}
                    onChange={onChange}
                    className='w-5 h-5 accent-red' />
                <input
                    type='text'
                    name='text'
                    value={value}
                    onChange={onChange}
                    placeholder='Enter task...' className='focus:outline-none w-full' />
                {error && <span className={`w-sm font-epilogue text-red text-xs mt-1`}>{error}</span>}
                <button type='submit' style={{ display: 'none' }} />
            </div>
            <ThreeDot onDelete={onDelete} />
        </div>
    )
}

export default FormTask