import { File } from '../models/file.model.js';

export const uploadFiles = async (req, res) => {
  const files = req.files;

  if (!files || files.length === 0) {
    return res.status(400).json({
      success: false,
      message: "No files uploaded.",
    });
  }

  try {
    // Map through files to create an array of objects
    const fileData = files.map((file) => ({
      name: file.originalname,
      path: file.path,
      fileSize: file.size,
      fileType: file.mimetype,
    }));

    // Save all files to DB
    const results = await File.insertMany(fileData);

    res.status(201).json({
      success: true,
      message: "Files uploaded successfully.",
      data: results,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error while saving files.",
      error: error.message,
    });
  }
};


export const getAllFiles = async(req, res) => {
    try{
        const result = await File.find();
        res.status(201).json({
            success: true,
            message: 'Successful file created.',
            data: result
        })
    }catch(error){
        res.status(500).json({
            success: false, 
            message: error        
        })
    }
}