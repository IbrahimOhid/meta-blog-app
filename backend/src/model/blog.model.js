import Schema, { model } from "mongoose"
const BlogSchema = new Schema({
    title: {type: String, required: true},
    description: String,
    image: {type: String, required: true},
    author: {
        name: {type: String, required: true},
        image: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }

})
export const Blog = model("Blog", BlogSchema)
  