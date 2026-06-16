import express from 'express';
import Task from '../models/Task.js';

const router = express.Router();

//1. GET all tasks from the database 
router.get('/',async(req, res)=> {
    try{
        const tasks = await Task.find({}).sort({
            createdAt: -1 });
            res.json(tasks);
        } catch (error) {
            res.status(500).json({ message:
                error.message});
            }
        });

        //2. POST a brand new task
        router.post('/', async(req, res)=> {
            const{title, description}= req.body;
            if (!title) return res.status(400).json({
                message:'A task title is required'});

                try{
                    const newTask = new Task({ title, description});
                    const savedTask = await newTask.save();
                    res.status(201).json(savedTask);
                } catch (error) {
                    res.status(400).json({message: error.message });
                }
            });

            //3. PUT (update) an existing task,s status or text
            router.put('/:id', async(req, res)=> {
                try {
                    const updatedTask = await
                Task.findByIdAndUpdate( req.params.id, req.body, {new: true});
                res.json(UpdatedTask);
                }catch (error) {
                    res.status(400).json({ message: error.message });
                }
            });

            //4. DELETE a task completely
            router.delete('/:id', async(req,res)=> {
                try {
                    await
                    Task.findByIdAndDelete(req.params.id);
                    res.json({ message: 'Task removed successfully'});
                } catch (error){
                    res.status(404).json({ message: error.message});
                }
            });

            export default router ;