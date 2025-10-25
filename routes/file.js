const express = require('express');
const router = express.Router();
const multer = require('multer');
const { uploadFile, getFiles, downloadFile } = require('../controllers/fileController');

// Multer config for local storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage });

// Routes
router.post('/upload', upload.single('file'), uploadFile);
router.get('/', getFiles);
router.get('/download/:filename', downloadFile);

module.exports = router;
