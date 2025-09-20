import React from 'react'
import Moon from '../../assets/moon.svg'

const Quote = () => {
    return (
        <div className='bg-red rounded-2xl p-5 md:p-10 flex gap-5 font-dokdo'>
            <img src={Moon} width={50} />
            <div className='text-white text-lg'>
                <p>“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”</p>
                <p>― Albert Einstein</p>
            </div>
        </div>
    )
}

export default Quote