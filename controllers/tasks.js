const Task = require('../models/tasks')
const getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ createdBy: req.user.id })
        console.log(req.user.id);

        res.status(200).json({ tasks })
    } catch (error) {
        res.status(400).json({ 'An error occured': error })
    }
}

const createTask = async (req, res) => {
    try {
        req.body.createdBy = req.user.id
        const { name } = req.body
        if (!name || name === "") {
            res.status(400).send("Please provide a name value")
        }
        const tasks = await Task.create(req.body)
        res.status(200).json({ tasks })
    } catch (error) {
        res.status(400).json({ 'An error occured': error })
    }
}

const updateTask = async (req, res) => {
    try {
        const {
            params: { _id: editId },
            body: { name },
            user: { id }
        } = req
        // const {params:{id}}
        if (!name) {
            res.status(400).json({ msg: 'name field cannot be empty' })
        }
        const tasks = await Task.findOneAndUpdate({ editId, createdBy: id }, req.body)
        if (!tasks) {
            res.status(400).json({ msg: `No taks matches id: ${editId}` })
        }
        res.status(200).json({ tasks })
    } catch (error) {
        res.status(400).json({ 'An error occured': error })
    }
}

const deleteTask = async (req, res) => {
    try {
        // const { id } = req.params;
        const {
            params: { _id: deleteId },
            user: { id }
        } = req
        const tasks = await Task.findOneAndDelete({ deleteId, createdBy: id })
        if (!tasks) {
            res.status(400).json({ msg: `Task does not exists` })
        }
        res.status(200).json({ tasks })
    } catch (error) {
        res.status(400).json({ 'Id does not exist': error })
    }
}

module.exports = { getAllTasks, createTask, updateTask, deleteTask }