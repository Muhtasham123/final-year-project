const {taskManagerSystemMessage} = require('../../prompts/taskManagerPrompt.js')
const taskManagerModel = require('../../models/taskManagerModel.js')
const { callTools } = require('../../utils.js')
const {addTaskTool,
    //    updateTaskTool, 
    //    deleteTaskTool, 
    //    readTaskTool
} = require('./taskManagerTools.js')

const processingNode = async (state)=>{
    try{
        console.log("Executing Task manager processing node...")
        const tasks = state.tasksManagerTasks

        if(tasks.length === 0){
            return
        }

        const message = taskManagerSystemMessage(tasks)

        response = await taskManagerModel.invoke([message])

        // calling tools
        const toolCalls = response.tool_calls || []

        if(toolCalls.length > 0){
            callTools(toolCalls, {
                'addTaskTool':addTaskTool,
                // 'updateTaskTool':updateTaskTool,
                // 'deleteTaskTool':deleteTaskTool,
                // 'readTaskTool':readTaskTool
            })
        }

        return {
            taskManagerMessages:[response]
        }
    }catch(error){
        console.log("Error in task manager processing node : ", error.message)
    }

}

module.exports = processingNode