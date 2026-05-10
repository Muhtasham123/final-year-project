require('dotenv').config()
const {ChatOpenAI} = require('@langchain/openai')
const ReviewModelSchema = require('../schemas/reviewModelSchema.js')

const rawModel = new ChatOpenAI({
    model:"gpt-4o-mini",
    apiKey: process.env.OPENAI_API_KEY
})
const reviewModel = rawModel.withStructuredOutput(ReviewModelSchema)

module.exports = reviewModel