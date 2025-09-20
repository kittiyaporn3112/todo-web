import React from 'react'
import InputLead from '../form/InputLead'

const FormNote = ({ title, description, onChange, error, onSubmit }) => {
    return (
        <form onSubmit={onSubmit} className='flex flex-col gap-5 bg-yellow p-3 rounded-xl'>
            <InputLead
                name='title'
                value={title}
                onChange={onChange}
                error={error.title}
            />
            <InputLead
                name='description'
                value={description}
                onChange={onChange}
            />
            <button type="submit" style={{ display: "none" }} />
        </form>
    )
}

export default FormNote