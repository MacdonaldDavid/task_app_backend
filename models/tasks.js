const mongoose = require('mongoose')
const TaskSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    createdBy: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: [true, "Please provide a value"]
    }
},
    { timeStamps: true },
)

module.exports = mongoose.model('Task', TaskSchema)