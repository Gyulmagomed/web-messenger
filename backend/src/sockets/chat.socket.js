import Message from '../models/Message.js';

export default function chatSocket(io, socket) {

  // пользователь заходит в чат
  socket.on('joinChat', (chatId) => {
    socket.join(`chat_${chatId}`);
    console.log(`👥 Socket ${socket.id} joined chat_${chatId}`);
  });

  // отправка сообщения
  socket.on('sendMessage', async ({ chatId, text, senderId }) => {
    try {
      const message = await Message.create({
        chatId,
        senderId,
        text,
        readBy: [senderId]
      });

      io.to(`chat_${chatId}`).emit('newMessage', message);
    } catch (err) {
      console.error('❌ sendMessage error:', err.message);
    }
  });

  // индикатор печати
  socket.on('typing', ({ chatId, userId }) => {
    socket.to(`chat_${chatId}`).emit('typing', { userId });
  });

}
