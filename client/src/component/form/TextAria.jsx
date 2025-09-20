import React from 'react'

const TextAria = ({ text, name, type, placeholder, onChange }) => {
    return (
        <div className='flex flex-col w-full'>
            <label htmlFor={name} className='mb-2 font-epilogue font-semibold text-white text-sm capitalize'>
                {text}
            </label>
            <textarea
                name={name}
                type={type}
                placeholder={placeholder}
                onChange={onChange}
                className='rounded-md bg-white/75 pl-3 py-2 font-epilogue focus:outline-none'
            />
        </div>
    )
}

export default TextAria