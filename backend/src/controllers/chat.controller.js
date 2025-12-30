import Chat from '../models/Chat.js';
import Message from '../models/Message.js';

export const createChat = async (req, res) => {
  const { participants, isGroup, name } = req.body;

  const chat = await Chat.create({
    participants,
    isGroup: !!isGroup,
    name: name || null
  });

  res.status(201).json(chat);
};

export const getMyChats = async (req, res) => {
  const chats = await Chat.find({
    participants: req.userId
  })
    .populate('participants', 'nickname online')
    .sort({ updatedAt: -1 });

  res.json(chats);
};

export const getMessages = async (req, res) => {
  const { chatId } = req.params;
  const { limit = 30, offset = 0 } = req.query;

  const messages = await Message.find({ chatId })
    .sort({ createdAt: -1 })
    .skip(Number(offset))
    .limit(Number(limit));

  res.json(messages.reverse());
};
