import express from 'express';
import multer from 'multer';

//configure multer storage
const storage = multer.diskStorage({
    destination: function(req, file, cb){
        cb(null, "uploads/")
    },
    filename: function (req, file, cb){
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, uniqueSuffix + "-" + file.originalname)
    }
})

const upload = multer({storage});

import {
    uploadFiles,
    getAllFiles
} from '../controllers/file.upload.controller.js'

const router = express.Router();

router.get('/', getAllFiles)
router.post('/', upload.array("files", 10), uploadFiles)

export default router;