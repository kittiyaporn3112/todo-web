import React from 'react'
import { song } from '../../util/Music'
import AudioPlayer from '../Audio/AudioPlayer'

const StatusNote = () => {

    return (
        <div>
            <h1 className='mb-3 font-epilogue font-bold text-xl'>Status your note</h1>
            <div className='flex flex-wrap gap-5'>
                <div className='bg-yellow rounded-2xl p-3 flex-1 border'>
                    <div className='h-full flex justify-around items-center font-epilogue'>
                        <div className='flex flex-col items-center'>
                            <h2 className='font-bold text-lg text-red'>10</h2>
                            <p className='font-medium text-md text-white'>All notes</p>
                        </div>
                        <div className='flex flex-col items-center'>
                            <h2 className='font-bold text-lg text-red'>5</h2>
                            <p className='font-medium text-md text-white'>Already</p>
                        </div>
                    </div>
                </div>
                <div className='bg-white border rounded-2xl p-3 flex-2'>
                    <AudioPlayer song={song} />
                    {/* {
                        song.map((item, index) =>
                            <div className='flex gap-10' key={index}>
                                <div className='w-20 h-20 p-2 border rounded-xl'>
                                    <div>{item.img}</div>
                                </div>
                                <div className='flex flex-col items-center'>
                                    <p className='font-epilogue font-bold text-xl'>{item.name}</p>
                                    <p className='font-epilogue text-base text-gray-400'>{item.by}</p>
                                    <p>{item.music}</p>
                                </div>
                            </div>
                        )
                    } */}
                </div>
            </div>
        </div>
    )
}

export default StatusNote