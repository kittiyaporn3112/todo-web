import React, { useEffect, useRef, useState } from 'react'
import { BsThreeDotsVertical } from "react-icons/bs";

const ThreeDot = ({ onDelete }) => {
    const [open, setOpen] = useState(false)
    const trigger = useRef(null);
    const dropdown = useRef(null);

    useEffect(() => {
        const clickHandler = ({ target }) => {
            if (!dropdown.current) return;
            if (
                !open ||
                dropdown.current.contains(target) ||
                trigger.current.contains(target)
            )
                return;
            setOpen(false);
        };
        document.addEventListener("click", clickHandler);
        return () => document.removeEventListener("click", clickHandler);
    });

    return (
        <div className='relative'>
            <BsThreeDotsVertical
                onClick={() => setOpen(!open)}
                ref={trigger}
            />
            <div
                ref={dropdown}
                onFocus={() => setOpen(true)}
                onBlur={() => setOpen(false)}
                className={`absolute -bottom-1 -left-17 bg-white shadow rounded-lg py-1 px-3 ${open ? 'block' : 'hidden'}`}>
                <button onClick={onDelete} className='font-epilogue font-bold text-xs text-red'>Delete</button>
            </div>
        </div>
    )
}

export default ThreeDot