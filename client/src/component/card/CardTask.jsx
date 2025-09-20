import React from 'react'

const CardTask = ({ task }) => {
    return (
        <div className=''>
            {
                task.map((i, index) =>
                    <div key={index}>
                        {
                            i.status === 'check'
                                ? (<input type='checkbox' checked />)
                                : (<input type='checkbox' />)
                        }

                        <p>{i.text}</p>
                    </div>
                )
            }
        </div>
    )
}

export default CardTask