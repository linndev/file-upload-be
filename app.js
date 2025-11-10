import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

dotenv.config({});

const port = process.env.PORT || "5000";
const mongo_uri = process.env.MONGODB_URI || "mongodb://localhost:27017/file-upload";

import fileRoutes from './routes/file.routes.js';

const app = express();

mongoose.connect(mongo_uri)
    .then(()=> {
        console.log("Database connection successful!");
    }).catch(err=>{
        console.log('Database connection failed!');
        process.exit(1);
    })

app.use(cors());
app.use(express.json());

app.get("/", (req, res)=> {
    res.send("Welcome, file upload.")
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

app.use('/api/file-upload', fileRoutes);

// Serve static uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.listen(port, ()=> {
    console.log(`Server is running on port : ${port}`);
})

