const {tool} = require('@langchain/core/tools')
const {addTaskToolSchema} = require('./toolSchemas.js')

const addTaskTool = tool(
    async ({title, description, category, priority, dueTime})=>{
        console.log("Using add task tool...")
        return "success"
    },
    {
        name:"addTaskTool",
        description:"Add task to the database",
        schema:addTaskToolSchema
    }
)


// const updateTaskTool = tool()

// const deleteTaskTool = tool()

// const readTaskTool = tool()

module.exports = {
    addTaskTool,
    // updateTaskTool,
    // deleteTaskTool,
    // readTaskTool
}