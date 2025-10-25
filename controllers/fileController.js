const fs = require('fs');
const path = require('path');

// Upload file
exports.uploadFile = (req, res) => {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    res.json({
        message: 'File uploaded successfully',
        file: req.file
    });
};

// List all files
exports.getFiles = (req, res) => {
    fs.readdir('uploads/', (err, files) => {
        if (err) return res.status(500).json({ message: err.message });
        res.json(files);
    });
};

// Download file
exports.downloadFile = (req, res) => {
    const filename = req.params.filename;
    const filePath = path.join(__dirname, '../uploads/', filename);
    res.download(filePath, (err) => {
        if (err) res.status(404).json({ message: 'File not found' });
    });
};
