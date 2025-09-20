import React, { useEffect, useState } from 'react'
import useTodoAuth from '../store/auth-store'
import { useParams } from 'react-router-dom'
import { readNote, updateNote } from '../api/note'
import FormNote from '../component/detail/FormNote'
import FormTask from '../component/detail/FormTask'
import Validation from '../validation/noteValidation'
import { createTask, removeTask, updateTask } from '../api/task'
import { useToast } from '../toastContext/toastService'
import ToastSuccess from '../component/toast/ToastSuccess'
import AddTask from '../component/detail/AddTask'

const DetailNote = () => {
    const token = useTodoAuth((s) => s.token)
    const { id } = useParams()
    const toast = useToast()
    const [error, setError] = useState({})
    const [taskText, setTaskText] = useState('')
    const [form, setForm] = useState({
        title: '',
        description: ''
    })
    const [task, setTask] = useState([])

    useEffect(() => {
        fetchNote(token, id)
    }, [])

    const fetchNote = async (token, id) => {
        await readNote(token, id)
            .then((res) => {
                // console.log(res.data.todo)
                setForm(res.data.todo)
                setTask(res.data.todo.tasks)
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

        await updateNote(token, id, form)
            .then((res) => {
                console.log(res)
                fetchNote(token, id)
            })
            .catch((err) => console.log(err))
    }

    const hdlOnChangeAddTask = (e) => setTaskText(e.target.value)

    const hdlSubmitTask = async (e) => {
        e.preventDefault()

        await createTask(token, id, { text: taskText })
            .then((res) => {
                console.log(res.data.task)
                // อัปเดต state tasks ใหม่
                setTask(prev => [...prev, res.data.task])

                fetchNote(token, id)
                setTaskText('') // ล้าง input
            })
            .catch((err) => console.log(err))
    }

    // อัปเดต task state และเรียก API อัตโนมัติ
    const hdlOnChangeTask = async (index, e) => {
        //รับอีเว้นจากอินพุต
        const { name, type, value, checked } = e.target //input ที่ user กำลังแก้
        //อัปเดตสเตท task
        const updatedTasks = task.map((task, i) =>
            i === index
                ? {
                    ...task,
                    [name]: type === 'checkbox' ? (checked ? 'check' : 'uncheck') : value
                }
                : task
        )
        //เซ็ต state ใหม่
        setTask(updatedTasks)

        // เอา task ที่ user แก้ (updatedTasks[index]) เรียก api updateTask
        try {
            const taskToUpdate = updatedTasks[index]
            await updateTask(token, taskToUpdate.id, {
                status: taskToUpdate.status,
                text: taskToUpdate.text
            })
        } catch (err) {
            console.log(err)
        }
    }

    const hdlDelete = async (taskId) => {
        console.log(id)
        //ถ้ากด ok ให้ลบได้
        if (window.confirm('Do you want to delete this note?')) {
            await removeTask(token, taskId)
                .then((res) => {
                    fetchNote(token, id)
                    toast.open(<ToastSuccess message={res.data.message} />)

                })
                .catch((err) => console.log(err))
        }
    }
    return (
        <div className=' flex gap-5 h-full'>
            <div className='flex-1'>
                <FormNote
                    title={form.title}
                    description={form.description}
                    onChange={hdlOnChange}
                    onSubmit={hdlSubmit}
                    error={error}
                />
                <AddTask
                    onSubmit={hdlSubmitTask}
                    onChange={hdlOnChangeAddTask}
                />
            </div>
            <div className='flex-2 h-full bg-yellow rounded-xl p-3'>
                <div className='flex flex-col gap-5'>
                    {
                        task.map((i, index) =>

                            <FormTask
                                key={i.id}
                                value={i.text}
                                status={i.status}
                                onChange={(e) => hdlOnChangeTask(index, e)}
                                onDelete={() => hdlDelete(i.id)}
                            />

                        )
                    }
                </div>
            </div>
        </div>
    )
}

export default DetailNote