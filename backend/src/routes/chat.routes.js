import express from 'express';
import auth from '../middleware/auth.middleware.js';
import {
  createChat,
  getMyChats,
  getMessages
} from '../controllers/chat.controller.js';

const router = express.Router();

router.post('/chats', auth, createChat);
router.get('/chats', auth, getMyChats);
router.get('/chats/:chatId/messages', auth, getMessages);

export default router;
