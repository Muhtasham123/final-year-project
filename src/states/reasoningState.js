const {z} = require('zod')
const {StateSchema, MessagesValue} = require('@langchain/langgraph')
const {addTaskToolSchema} = require('../subAgents/taskManagerAgent/toolSchemas')

const ReasoningState = new StateSchema({
    userQuery: z.string(),
    messages: MessagesValue, //stores history of messages
    taskManagerMessages: MessagesValue, //stores history of messages for taskManager agent
    draftsManagerMessages: MessagesValue, //stores history of messages for draftsManager agent
    remindersManagerMessages: MessagesValue, //stores history of messages for remindersManager agent
    tasksManagerTasks: z.nullable(z.array(z.string())), //stores tasks for task manager agent
    draftsManagerTasks: z.nullable(z.array(z.string())), //stores tasks for drafts manager agent
    remindersManagerTasks: z.nullable(z.array(z.string())), //stores tasks for reminders and follow up manager agent
    iterations: z.number(),
    maxIterations: z.number(), // Max retries
    feedback: z.nullable(z.string()), // feedback provided by review LLM for improvement
    tasks: z.array(addTaskToolSchema)
})


module.exports = ReasoningState
