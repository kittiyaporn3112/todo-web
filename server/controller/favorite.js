const prisma = require('../config/prisma')

exports.create = async(req, res) => {
    try {
        const { todoId } = req.body
        const userId = req.user.id
        //หา todoId, userId ว่ามีไหมถ้ามีให้ลบ
        const favExist = await prisma.favoriteTodo.findFirst({
            where: { todoId: Number(todoId), userId }
        })
        if(favExist){
            await prisma.favoriteTodo.delete({
                where: {
                    id: favExist.id
                }
            })
            return res.json({message: 'Removed from favorites'})
        }
        //ถ้าไม่มีให้สร้าง favorite
        const fav = await prisma.favoriteTodo.create({
            data: {
                todoId: Number(todoId),
                userId: userId
            }
        })
        
        res.json({fav})
    } catch (error) {
        console.log(error.message)
        res.status(500).json({ message: 'server error'})
    }
}

exports.list = async(req, res) => {
    try {
        const fav= await prisma.favoriteTodo.findMany({
            where: { userId: Number(req.user.id)},
            include: { 
                Todo: {
                    select: {
                        title: true,
                        description: true,
                        updatedAt: true,
                        tasks: {
                            select: {
                                id: true,
                                status: true
                            }
                        }
                    }
                }
            }
        })

        if(!fav.length === 0){
            return res.json({message: 'No favorite Note'})
        }

        const data = fav.map((f) => {
            const tasks = f.Todo.tasks
            const total = tasks.length
            const done = tasks.filter((t) => t.status === 'check').length
            const progress = total > 0 ? Math.round((done / total) * 100) : 0

            return {
                ...f.Todo,
                progress
            }
        })

        res.json({ fav: data })
    } catch (error) {
        console.log(error.message)
        res.status(500).json({ message: 'server error'})
    }
}
