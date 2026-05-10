require('dotenv').config()
const {ChatOpenAI} = require('@langchain/openai')
const {addTaskTool, updateTaskTool, deleteTaskTool, readTaskTool} = require('../subAgents/taskManagerAgent/taskManagerTools.js')

const rawModel = new ChatOpenAI({
    model:"gpt-4o-mini",
    apiKey: process.env.OPENAI_API_KEY
})

const tools = [addTaskTool]
const taskManagerModel = rawModel.bindTools(tools)

module.exports = taskManagerModel