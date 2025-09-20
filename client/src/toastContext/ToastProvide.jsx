import React, { Children, useState } from 'react'
import ToastContext from './toastService'
import { FaXmark } from "react-icons/fa6";

const ToastProvide = ({ children }) => {
    const [toasts, setToasts] = useState([])

    const open = (component, timeout = 3000) => {
        const id = Date.now()
        setToasts(toasts => [...toasts, { id, component }])

        setTimeout(() => close(id), timeout)
        return id
    }

    const close = (id) =>
        setToasts((toasts) => toasts.filter((toasts) => toasts.id !== id))
    return (
        <ToastContext.Provider value={{ open, close }}>
            {children}
            <div className='space-y-2 absolute bottom-4 right-4'>
                {
                    toasts.map((toast) => (
                        <div key={toast.id}>
                            {toast.component}
                        </div>
                    ))
                }
            </div>
        </ToastContext.Provider>
    )
}

export default ToastProvide