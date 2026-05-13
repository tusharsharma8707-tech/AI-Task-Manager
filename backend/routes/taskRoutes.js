const express = require("express");

const Task = require("../models/Task");

const authMiddleware = require("../middleware/authMiddleware");

const categorizeTask = require("../utils/categorizeTask");

const router = express.Router();

router.post("/", authMiddleware, async (req, res) => {

    try {

        const {
            title,
            description,
            priority
        } = req.body;

        const category = categorizeTask(title);

        const task = new Task({
            title,
            description,
            priority,
            category,
            userId: req.user.id
        });

        await task.save();

        res.json(task);

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }

});

router.get("/", authMiddleware, async (req, res) => {

    try {

        const tasks = await Task.find({
            userId: req.user.id
        });

        res.json(tasks);

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }

});

router.put("/:id", authMiddleware, async (req, res) => {

    try {

        const updatedTask =
            await Task.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

        res.json(updatedTask);

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }

});

router.delete("/:id", authMiddleware, async (req, res) => {

    try {

        await Task.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message: "Task deleted"
        });

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;