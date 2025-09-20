import React from 'react'

const TextInput = ({ w, text, name, type, placeholder, onChange, value, error }) => {
    return (
        <div className='flex flex-col w-full'>
            <label htmlFor={name} className='mb-2 font-epilogue font-semibold text-white text-sm capitalize'>
                {name}
            </label>
            <input
                name={name}
                type={type}
                placeholder={placeholder}
                onChange={onChange}
                value={value}
                className={`${w} border rounded-md bg-white/75 pl-3 py-2 font-epilogue focus:outline-none`}
            />
            {error && <span className={`w-sm font-epilogue ${text} text-xs mt-1`}>{error}</span>}
        </div>
    )
}

export default TextInput