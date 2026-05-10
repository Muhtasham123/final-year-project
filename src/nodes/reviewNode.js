const reviewModel = require('../models/reviewModel.js')
const {SystemMessage} = require('@langchain/core/messages')
const reviewSystemMessage = require('../prompts/reviewSystemMessage.js')

const reviewNode  = async (state)=>{
    try{

        console.log("reviewing...")

        if(state.iterations >= state.maxIterations){
            return {
                feedback:null
            }
        }

        const message = reviewSystemMessage(
            state.tasksManagerTasks,
            state.draftsManagerTasks,
            state.remindersManagerTasks,
            state.userQuery
        )

        const response = await reviewModel.invoke([message])

        const feedback = response?.feedback ?? null

        console.log(feedback)

        return {
            feedback,
            messages: feedback ? [new SystemMessage(feedback)] : [],
            iterations: state.iterations+1
        }
    }catch(error){
        console.log("Error in review node : ", error.message)
    }
}

module.exports = reviewNode