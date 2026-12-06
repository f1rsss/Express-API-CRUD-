const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let books = [
  {
    id: "1",
    title: "Война и мир",
    description: "Роман-эпопея",
    authors: "Лев Толстой",
    favorite: "yes",
    fileCover: "cover1.jpg",
    fileName: "war-and-peace.pdf"
  }
];

let nextId = 2;

// Авторизация
app.post('/api/user/login', (req, res) => {
  res.status(201).json({ id: 1, mail: "test@mail.ru" });
});

// Получение всех книг
app.get('/api/books', (req, res) => {
  res.json(books);
});

// Получить книгу по id
app.get('/api/books/:id', (req, res) => {
  const book = books.find(b => b.id === req.params.id);
  if (!book) {
    return res.status(404).json({ message: 'Книга не найдена' });
  }
  res.json(book);
});

// Создание книги
app.post('/api/books', (req, res) => {
  const { title, description, authors, favorite, fileCover, fileName } = req.body;

  const newBook = {
    id: String(nextId++),
    title: title || "",
    description: description || "",
    authors: authors || "",
    favorite: favorite || "",
    fileCover: fileCover || "",
    fileName: fileName || ""
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// Редактирование книги по id
app.put("/api/books/:id", (req, res) => {
  const index = books.findIndex(b => b.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Книга не найдена' });
  }

  const { title, description, authors, favorite, fileCover, fileName } = req.body;

  books[index] = {
    ...books[index],
    title: title ?? books[index].title,
    description: description ?? books[index].description,
    authors: authors ?? books[index].authors,
    favorite: favorite ?? books[index].favorite,
    fileCover: fileCover ?? books[index].fileCover,
    fileName: fileName ?? books[index].fileName
  };

  res.json(books[index]);
});

// Удаление книги по id
app.delete("/api/books/:id", (req, res) => {
  const index = books.findIndex(b => b.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Книга не найдена' });
  }

  books.splice(index, 1);
  res.json({ message: 'Книга удалена' });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});