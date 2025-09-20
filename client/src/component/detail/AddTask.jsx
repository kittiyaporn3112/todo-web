import React from 'react'
import TextAria from '../form/TextAria'

const AddTask = ({ onSubmit, onChange }) => {
    return (
        <form onSubmit={onSubmit} className='mt-5 bg-red p-3 rounded-xl'>
            <TextAria
                type='text'
                name='text'
                text='Add task'
                placeholder='Enter task...'
                onChange={onChange}
            />
        </form>
    )
}

export default AddTask