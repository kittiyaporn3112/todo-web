import React, { useEffect } from 'react'
import FormTodo from '../component/task/FormTodo'
import { useState } from 'react'
import Validation from '../validation/noteValidation'
import { createNote, listNote, removeNote } from '../api/note'
import useTodoAuth from '../store/auth-store'
import CardNoteList from '../component/card/CardNoteList'
import { dateFormat } from '../util/dateFormat'
import { useToast } from '../toastContext/toastService'
import ToastSuccess from '../component/toast/ToastSuccess'
import { Link } from 'react-router-dom'

const Note = () => {
    const token = useTodoAuth((s) => s.token)
    const toast = useToast()
    const [error, setError] = useState({})
    const [data, setData] = useState([])
    const [form, setForm] = useState({
        title: '',
        description: ''
    })

    useEffect(() => {
        getNote(token)
    }, [])

    const getNote = async (token) => {
        await listNote(token)
            .then((res) => {
                setData(res.data.todos)
            })
    }

    const hdlOnChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const hdlSubmit = async (e) => {
        e.preventDefault()
        const validationErrors = Validation(form)
        setError(validationErrors)

        if (Object.keys(validationErrors).length > 0) {
            return
        }
        await createNote(token, form)
            .then((res) => {
                setForm({
                    title: '',
                    description: ''
                })
                toast.open(<ToastSuccess message={res.data.message} />)
                getNote(token)
            }
            )
            .catch((err) => console.log(err))
    }

    const hdlRemove = async (id) => {
        //ถ้ากด ok ให้ลบได้
        if (window.confirm('Do you want to delete this note?')) {
            await removeNote(token, id)
                .then((res) => {
                    toast.open(<ToastSuccess message={res.data.message} />)
                    getNote(token)
                })
                .catch((err) => console.log(err))
        }
    }
    return (
        <div>
            <FormTodo
                onChange={hdlOnChange}
                onSubmit={hdlSubmit}
                error={error}
                value={form}
            />
            <div className='mt-5 grid grid-cols-4 gap-5'>
                {
                    data.map((item, index) =>
                        <Link
                            to={`/note/` + item.id}
                            key={index}
                        >
                            <CardNoteList
                                title={item.title}
                                descriptin={item.description}
                                update={dateFormat(item.updatedAt)}
                                onDelete={() => hdlRemove(item.id)}
                            />
                        </Link>
                    )
                }
            </div>
        </div >
    )
}

export default Note

{/* <div className='flex flex-wrap gap-5 mt-5'> */ }