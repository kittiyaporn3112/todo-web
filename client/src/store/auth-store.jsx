import axios from 'axios';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { login, register } from '../api/auth';

const authStore = (set, get) => ({
    user: null,
    token: null,
    actionLogin: async (form) => {
        const res = await login(form)
        //รับข้อมูลจากหลังบ้านมาเก็บไว้ใน user and token ที่ประกาศไว้ข้างบน
        set({
            user: res.data.payload,
            token: res.data.token
        })
        //ส่งข้อมูลกลับ
        return res
    },
    actionRegister: async (form) => {
        const res = await register(form)

        return res
    },
    actionLogout: () => {
        set({
            user: null,
            token: null
        })
    }
})

const usePersist = {
    name: 'todo-store',
    storage: createJSONStorage(() => localStorage)
}

const useTodoAuth = create(persist(authStore, usePersist))

export default useTodoAuth