const prisma = require('../config/prisma')

exports.create = async(req, res) => {
    try {
        const { text } = req.body

        const task = await prisma.task.create({
            data: { 
                text: text,
                todoId: Number(req.params.id)
            }
        })

        res.json({ task })
    } catch (error) {
        console.log(error.message)
        res.status(500).json({message: 'server error'})
    }
}

exports.update = async(req, res) => {
    try {
        const { status, text } = req.body
        const userId = req.user.id
        //เตรียมออบเจ็คว่าจะอัปเดตฟิลไหน
        const data = {}
        if(status !== undefined) data.status = status
        if(text !== undefined) data.text = text

        // ป้องกันกรณี body ไม่มี field ที่จะอัปเดต
        if (Object.keys(data).length === 0) {
            return res.status(400).json({ message: "No valid fields to update" })
        }

        const user = await prisma.task.findFirst({
            where: {
                id: Number(req.params.id)
            }, 
            include: {
                Todo: {
                    select: {
                        userId: true
                    }
                }
            }
        })
        if(user.Todo.userId !== userId){
            return res.status(403).json({message: 'You do not have the right to edit this task'})
        }

        const task = await prisma.task.update({
            where: {
                id: Number(req.params.id)
            },
            data
        })

        res.json({ task })
    } catch (error) {
        console.log(error.message)
        res.status(500).json({message: 'server error'})
    }
}

// // exports.changeStatus = async(req, res) => {
//     try {
//         const { id, status } = req.body
//         const userId = req.user.id

//         const task = await prisma.task.findFirst({
//             where: {
//                 id: Number(id)
//             }, 
//             include: {
//                 Todo: {
//                     select: {
//                         userId: true
//                     }
//                 }
//             }
//         })
//         if(task.Todo.userId !== userId){
//             return res.status(403).json({message: 'You do not have the right to change your status'})
//         }

//         const statusChange = await prisma.task.update({
//             where: {
//                 id: Number(id)
//             },
//             data: { status: status }
//         })

//         res.json({statusChange})
//     } catch (error) {
//         console.log(error.message)
//         res.status(500).json({message: 'server error'})
//     }
// // }

exports.remove = async(req, res) => {
    try {
        const { id } = req.params
        const userId = req.user.id
        //หาข้อมูล
        const task = await prisma.task.findFirst({
            where: { 
                id: Number(id)
            },
            include: {Todo: true}
        })
        //เช็คผู้ใช้และข้อมูลว่ามีหรือไม่
        if(!task){
            return res.status(404).json({message: 'Task not found'})
        }
        if(task.Todo.userId !== userId){
            return res.status(403).json({message: 'You cannot delete this task'})
        }
        //ลบข้อมูล
        await prisma.task.delete({
            where: { id: Number(id)}
        })
        
        res.json({message: 'Task deleted'})
    } catch (error) {
        console.log(error.message)
        res.status(500).json({message: 'server error'})
    }
}