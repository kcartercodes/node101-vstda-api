const express = require('express');
const morgan = require('morgan');

const app = express();

app.use(express.json());
app.use(morgan('dev'));

let todoItems = [
    {
        todoItemId: 0,
        name: 'an item',
        priority: 3,
        completed: false
    },
    {
        todoItemId: 1,
        name: 'another item',
        priority: 2,
        completed: false
    },
    {
        todoItemId: 2,
        name: 'a done item',
        priority: 1,
        completed: true
    }
];

app.get('/', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

app.get('/api/TodoItems', (req, res) => {
    res.status(200).json(todoItems);
});

app.get('/api/TodoItems/:id', (req, res) => {
    const id = Number(req.params.id);

    const item = todoItems.find(t => t.todoItemId === id);

    if (!item) {
        return res.status(404).json({ error: 'Not Found' });
    }

    res.status(200).json(item);
});

app.post('/api/TodoItems', (req, res) => {
    const newItem = req.body;

    todoItems.push(newItem);

    res.status(201).json(newItem);
});

app.delete('/api/TodoItems/:id', (req, res) => {
    const id = Number(req.params.id);

    const index = todoItems.findIndex(t => t.todoItemId === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Not Found' });
    }

    const deletedItem = todoItems.splice(index, 1) [0];

    res.status(200).json(deletedItem);
});

module.exports = app;
