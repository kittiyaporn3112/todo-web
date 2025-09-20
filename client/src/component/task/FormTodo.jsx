import React from 'react'
import TextInput from '../form/TextInput'
import Button from '../form/Button'

const FormTodo = ({ onChange, onSubmit, error, value }) => {

    return (
        <div className='bg-yellow p-5 rounded-2xl'>
            <h1 className='font-epilogue font-bold text-lg text-white mb-5'>Add your Note</h1>
            <form onSubmit={onSubmit} className='flex flex-col gap-5'>
                <TextInput
                    type='text'
                    name='title'
                    placeholder='Enter title...'
                    text='text-red'
                    onChange={onChange}
                    error={error.title}
                    value={value.title}
                />
                <TextInput
                    type='text'
                    name='description'
                    placeholder='Enter description...'
                    text='text-red'
                    onChange={onChange}
                    value={value.description}
                />
                <button
                    type='submit'
                    className='hidden'
                />
            </form>
        </div>
    )
}

export default FormTodo