import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// routes
import authRoutes from './routes/auth.routes.js';
import chatRoutes from './routes/chat.routes.js';

// sockets
import chatSocket from './sockets/chat.socket.js';

dotenv.config();

// ======================
// APP
// ======================
const app = express();
app.use(cors());
app.use(express.json());

// ======================
// HTTP SERVER
// ======================
const server = http.createServer(app);

// ======================
// SOCKET.IO
// ======================
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// ======================
// MONGODB
// ======================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });

// ======================
// ROUTES
// ======================
app.get('/', (req, res) => {
  res.send('Messenger backend is running 🚀');
});

app.use('/api', authRoutes);
app.use('/api', chatRoutes);

// ======================
// SOCKET.IO EVENTS
// ======================
io.on('connection', (socket) => {
  console.log('🔌 Socket connected:', socket.id);

  // подключаем обработчики чатов
  chatSocket(io, socket);

  socket.on('disconnect', () => {
    console.log('❌ Socket disconnected:', socket.id);
  });
});

// ======================
// START SERVER
// ======================
const PORT = process.env.PORT || 7777;

server.listen(PORT, () => {
  console.log(`✅ Server started on http://localhost:${PORT}`);
});
