const {z} = require('zod')

const ReasoningModelSchema = z.object({
    tasksManagerTasks: z.nullable(z.array(z.string())),
    draftsManagerTasks: z.nullable(z.array(z.string())),
    remindersManagerTasks: z.nullable(z.array(z.string()))
})

module.exports = ReasoningModelSchema