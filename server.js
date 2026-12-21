const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Dữ liệu mẫu lưu tạm trên RAM (đủ dùng để demo nhanh trong 1 ngày)
let tasks = [
  { id: '1', title: 'Hoàn thành slide tiếng Anh FocusFlow', done: false },
  { id: '2', title: 'Test API trên Render', done: true },
];
let sessionsCompleted = 0;

// Kiểm tra server còn sống
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'FocusFlow API is running on Render!' });
});

// Lấy toàn bộ tasks và số phiên học
app.get('/api/data', (req, res) => {
  res.json({ tasks, sessionsCompleted });
});

// Thêm task mới
app.post('/api/tasks', (req, res) => {
  const { title } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const newTask = { id: Date.now().toString(), title: title.trim(), done: false };
  tasks.unshift(newTask);
  res.status(201).json(newTask);
});

// Đổi trạng thái hoàn thành của task
app.patch('/api/tasks/:id', (req, res) => {
  const task = tasks.find((t) => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  task.done = !task.done;
  res.json(task);
});

// Xóa task
app.delete('/api/tasks/:id', (req, res) => {
  tasks = tasks.filter((t) => t.id !== req.params.id);
  res.json({ deleted: true });
});

// Tăng số phiên Pomodoro hoàn thành
app.post('/api/sessions/increment', (req, res) => {
  sessionsCompleted += 1;
  res.json({ sessionsCompleted });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});