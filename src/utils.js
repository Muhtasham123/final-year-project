const reviewRouter = (state)=>{
    let returnValue = ''
    if(!state.feedback){
        returnValue = 'notNeedsImprovement'
    }
    else{
        returnValue = 'needsImprovement'
    }
    return returnValue
}

const callTools = (toolCalls, toolsObject)=>{
    for(const toolCall of toolCalls){
        const tool = toolsObject[toolCall.name]
        tool.invoke(toolCall.args)
    }
}

module.exports = {reviewRouter, callTools}