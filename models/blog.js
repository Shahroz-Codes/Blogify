const { Schema, model } = require("mongoose")


const blogSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    createdby: {
        type: Schema.Types.ObjectId,
        ref: 'user'
    },    
    coverImage: {
        type: String,
        required: false,
    }

}, { timestamps: true })

const Blog = model('blog', blogSchema)

module.exports = Blog;