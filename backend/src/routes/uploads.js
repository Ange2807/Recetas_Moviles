import express from 'express';
import multer from 'multer';
import path from 'path';

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.resolve('uploads')),
  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname) || '.jpg';
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${extension}`;
    cb(null, fileName);
  }
});

const upload = multer({
  storage,
  fileFilter: (_req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    cb(null, allowedTypes.includes(file.mimetype));
  }
});

router.post('/', upload.single('image'), (request, response) => {
  if (!request.file) {
    return response.status(400).json({ message: 'No se subió ninguna imagen.' });
  }

  const imageUrl = `${request.protocol}://${request.get('host')}/uploads/${request.file.filename}`;
  return response.status(201).json({ imageUrl });
});

export default router;
