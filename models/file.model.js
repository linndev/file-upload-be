import mongoose from 'mongoose';

const FileSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    path: {
        type: String, 
        required: true
    },
    fileType: {
        type: String, 
        required: true
    },
    fileSize: {
        type: Number,
        required: true
    }
}, {
    timestamps: true
})

export const File =  mongoose.model('File', FileSchema);