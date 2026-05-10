const {z} = require('zod')

// addTaskTool schema
const addTaskToolSchema = z.object({
    title:z.string(),
    description:z.string(),
    category:z.enum(['work', 'personal', 'routine']),
    priority:z.enum(['low', 'medium', 'high']),
    dueTime:z.string()
})

module.exports = {addTaskToolSchema}

