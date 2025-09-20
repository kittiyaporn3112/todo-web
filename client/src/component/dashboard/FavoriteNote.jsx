import React from 'react'
import CardNote from '../card/CardNote'

const FavoriteNote = ({ fav }) => {

    return (
        <div>
            <h1 className='mb-3 font-epilogue font-bold text-xl'>Favorite Note</h1>
            <div className='flex flex-wrap gap-5'>
                {
                    fav.map((item, index) =>
                        <CardNote
                            key={index}
                            title={item.title}
                            descriptin={item.description}
                            percent={item.progress}
                        />
                    )
                }
            </div>
        </div>
    )
}

export default FavoriteNote