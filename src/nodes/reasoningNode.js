const reasoningModel = require('../models/reasoningModel.js')

const reasoningNode  = async (state)=>{
    try{
        const iterations = state.iterations
        const maxIterations = state.maxIterations

        console.log("reasoning...")

        const messages = state.messages

        const response = await reasoningModel.invoke(messages)

        return {
            tasksManagerTasks:response.tasksManagerTasks,
            draftsManagerTasks:response.draftsManagerTasks,
            remindersManagerTasks:response.remindersManagerTasks,
        }
    }catch(error){
        console.log("Error in reasoning node : ", error.message)
    }
}

module.exports = reasoningNode