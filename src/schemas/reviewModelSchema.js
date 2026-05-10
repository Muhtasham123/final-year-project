const {z} = require('zod')

const ReviewModelSchema = z.object({
    feedback: z.nullable(z.string())
})

module.exports = ReviewModelSchema