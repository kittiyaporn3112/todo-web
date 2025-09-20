import React from 'react'

const Button = ({ name, c }) => {
    return (
        <button className={`${c} border rounded-md py-1 px-3 font-dokdo font-bold text-2xl`}>{name}</button>
    )
}

export default Button