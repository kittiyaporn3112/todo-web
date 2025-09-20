import React from 'react'
import ThreeDot from '../form/ThreeDot';

const CardNoteList = ({ title, descriptin, update, onDelete }) => {

    return (
        <div className=' bg-white border rounded-2xl p-5 flex flex-col justify-between'>
            <div>
                <div className='flex justify-between items-center mb-2'>
                    <h1 className='font-epilogue font-bold text-lg line-clamp-1'>{title}</h1>
                    <ThreeDot onDelete={onDelete} />
                </div>
                {
                    descriptin
                        ? (<p className='font-epilogue text-sm text-gray-400 mb-5'>{descriptin}</p>)
                        : (<p className='font-epilogue text-sm text-gray-400 mb-5'>No Description</p>)
                }
            </div>
            <div className='flex justify-end'>
                <p className='font-epilogue text-xs text-gray-400'>{update}</p>
            </div>
        </div>
    )
}

export default CardNoteList