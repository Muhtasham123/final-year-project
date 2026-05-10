require('dotenv').config()
const {ChatOpenAI} = require('@langchain/openai')
const ReasoningModelSchema = require('../schemas/reasoningModelSchema.js')

const rawModel = new ChatOpenAI({
    model:"gpt-4o-mini",
    apiKey: process.env.OPENAI_API_KEY
})
const reasoningModel = rawModel.withStructuredOutput(ReasoningModelSchema)

module.exports = reasoningModel