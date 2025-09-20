import React, { useEffect, useState } from 'react'
import Profile from '../component/dashboard/Profile'
import StatusNote from '../component/dashboard/StatusNote'
import FavoriteNote from '../component/dashboard/FavoriteNote'
import Quote from '../component/dashboard/Quote'
import useTodoAuth from '../store/auth-store'
import { fav } from '../api/note'

const Home = () => {
    const token = useTodoAuth((s) => s.token)
    const [favorite, setFavorite] = useState([])

    useEffect(() => {
        getFav(token)
    }, [token])

    const getFav = async (token) => {
        try {
            const res = await fav(token)
            setFavorite(res.data.fav)
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <div className='flex flex-col gap-6'>
            <Profile />
            <StatusNote />
            <FavoriteNote fav={favorite} />
            <Quote />
        </div>
    )
}

export default Home