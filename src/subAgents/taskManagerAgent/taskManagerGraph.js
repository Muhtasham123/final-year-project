const {StateGraph, END, START} = require('@langchain/langgraph')
const ReasoningState = require('../../states/reasoningState.js')
const processingNode = require('./processingNode.js')
const {ToolNode, toolsCondition} = require('@langchain/langgraph/prebuilt')
const {addTaskTool, updateTaskTool, deleteTaskTool, readTaskTool} = require('./taskManagerTools.js')

// Tool Node
const tools = [addTaskTool]
const toolNode = new ToolNode(tools, {handleToolErrors:true})

const taskManagerAgent = new StateGraph(ReasoningState)
.addNode('processing', processingNode)
.addNode('tools', toolNode)

.addEdge(START, 'processing')
.addConditionalEdges('processing', toolsCondition)
.addEdge('tools', 'processing')
.addEdge('processing', END)

.compile()

module.exports = taskManagerAgent