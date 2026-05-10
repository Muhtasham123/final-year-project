const {StateGraph, END, START} = require('@langchain/langgraph')
const {HumanMessage} = require('@langchain/core/messages')
const reasoningSystemMessage = require('./prompts/reasoningPrompt.js')
const ReasoningState = require('./states/reasoningState.js')
const reasoningNode = require('./nodes/reasoningNode.js')
const reviewNode = require('./nodes/reviewNode.js')
const {reviewRouter} = require('./utils.js')
const taskManagerAgent = require('./subAgents/taskManagerAgent/taskManagerGraph.js')

const agent = new StateGraph(ReasoningState)
.addNode('reasoning', reasoningNode)
.addNode('review', reviewNode)
.addNode('taskManagerAgent', taskManagerAgent)

.addEdge(START, 'reasoning')
.addEdge('reasoning', 'review')
.addConditionalEdges('review', 
    reviewRouter, 
    {'needsImprovement':'reasoning', 
     'notNeedsImprovement':'taskManagerAgent'
    })
.addEdge('taskManagerAgent', END)
.compile()

const invokeAgent = async()=>{
    const finalState = await agent.invoke({
        messages:[reasoningSystemMessage,
            new HumanMessage("Create tasks for going to grocery shopping tomorrow and also implementing auth feature in the final year project before next week and update the task for creating final year project proposal to be done. And remind me tomorrow to message ali on project progress")
        ],
        userQuery:"Create tasks for going to grocery shopping tomorrow and also implementing auth feature in the final year project before next week and update the task for creating final year project proposal to be done. And remind me tomorrow to message ali on project progress",
        iterations:0,
        maxIterations:3,
        feedback: null
    })

    console.log(finalState)
}

invokeAgent()

