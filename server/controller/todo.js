const prisma = require('../config/prisma')

exports.create = async(req, res) => {
    try {
        const { title, description } = req.body

        const todo = await prisma.todo.create({
            data: {
                title: title,
                description: description,
                userId: req.user.id
            }
        })

        res.json({message: 'Successfully created note'})
    } catch (error) {
        console.log(error.message)
        res.status(500).json({message: 'server error'})
    }
}

exports.list = async(req, res) => {
    try {
        const todos = await prisma.todo.findMany({
            where: {
                userId: Number(req.user.id)
            }
        })
        if(todos.length === 0){
            return res.status(400).json({ ok: false, message: 'No note'})
        }

        res.json({ todos })
    } catch (error) {
        console.log(error.message)
        res.status(500).json({message: 'server error'})
    }
}

exports.read = async(req, res) => {
    try {
        //รูปเดิม {id: '5'} แล้ว destructure ออกมา
        // const { id } = req.params
        const userId = req.user.id

        const todo = await prisma.todo.findFirst({
            where: {
                id: Number(req.params.id)
            },
            include: {
                tasks: true
            }
        })

        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' });
          }

          if (todo.userId !== userId) {
            return res.status(403).json({ message: "You do not have the right to edit this todo" });
          }

        res.json({ todo })
    } catch (error) {
        console.log(error.message)
        res.status(500).json({message: 'server error'})
    }
}

exports.update = async(req, res) => {
    try {
        const { title, description } = req.body
        
        const todo = await prisma.todo.update({
            where: {
                id: Number(req.params.id)
            },
            data: {
                title: title,
                description: description
            }
        })

        res.json({ todo })
    } catch (error) {
        console.log(error.message)
        res.status(500).json({message: 'server error'})
    }
}

exports.remove = async(req, res) => {
    try {
        const userId = req.user.id
        const { id } = req.params

        const todo = await prisma.todo.findFirst({
            where: { id: Number(id) }
        })
        if(!todo){
            return res.status(404).json({message: 'Todo not found'})
        }
        if(todo.userId !== userId){
            return res.status(403).json({message: 'You cannot delete this Todo'})
        }

        await prisma.todo.delete({
            where: {
                id: Number(id)
            }
        })

        res.json({message: 'Note deleted'})
    } catch (error) {
        console.log(error.message)
        res.status(500).json({message: 'server error'})
    }
}



