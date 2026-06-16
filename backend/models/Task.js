import mongoose from 'mongoose';

const taskSchema= mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: false,
        },
        isCompleted: {
            type: Boolean,
            required: true,
            default: false,
        },
    },
    {
        timestamps: true,   // Automatically manages createdAt and updatedAt values
    }
);

const Task = mongoose.model('Task', taskSchema);
export default Task;
