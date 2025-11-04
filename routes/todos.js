const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

// 모든 할일 조회
router.get('/', async (req, res) => {
	try {
		const todos = await Todo.find().sort({ createdAt: -1 });
		res.json(todos);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
});

// 단일 할일 조회
router.get('/:id', async (req, res) => {
	try {
		const todo = await Todo.findById(req.params.id);
		if (!todo) {
			return res.status(404).json({ message: '할일을 찾을 수 없습니다.' });
		}
		res.json(todo);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
});

// 새 할일 생성
router.post('/', async (req, res) => {
	try {
		const { title, description, priority, dueDate, category, tags } = req.body;

		// title 필수 검증
		if (!title || title.trim() === '') {
			return res.status(400).json({ message: '제목은 필수입니다.' });
		}

		const todo = new Todo({
			title,
			description: description || '',
			priority: priority || 'medium',
			dueDate: dueDate || null,
			category: category || 'general',
			tags: tags || [],
		});

		const savedTodo = await todo.save();
		res.status(201).json(savedTodo);
	} catch (error) {
		res.status(400).json({ message: error.message });
	}
});

// 할일 수정
router.put('/:id', async (req, res) => {
	try {
		const { title, description, completed, priority, dueDate, category, tags } = req.body;

		const todo = await Todo.findById(req.params.id);
		if (!todo) {
			return res.status(404).json({ message: '할일을 찾을 수 없습니다.' });
		}

		// 수정할 필드만 업데이트
		if (title !== undefined) todo.title = title;
		if (description !== undefined) todo.description = description;
		if (completed !== undefined) todo.completed = completed;
		if (priority !== undefined) todo.priority = priority;
		if (dueDate !== undefined) todo.dueDate = dueDate;
		if (category !== undefined) todo.category = category;
		if (tags !== undefined) todo.tags = tags;

		const updatedTodo = await todo.save();
		res.json(updatedTodo);
	} catch (error) {
		res.status(400).json({ message: error.message });
	}
});

// 할일 삭제
router.delete('/:id', async (req, res) => {
	try {
		const todo = await Todo.findByIdAndDelete(req.params.id);
		if (!todo) {
			return res.status(404).json({ message: '할일을 찾을 수 없습니다.' });
		}
		res.json({ message: '할일이 삭제되었습니다.' });
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
});

// 완료 상태 토글
router.patch('/:id/toggle', async (req, res) => {
	try {
		const todo = await Todo.findById(req.params.id);
		if (!todo) {
			return res.status(404).json({ message: '할일을 찾을 수 없습니다.' });
		}

		todo.completed = !todo.completed;
		const updatedTodo = await todo.save();
		res.json(updatedTodo);
	} catch (error) {
		res.status(400).json({ message: error.message });
	}
});

module.exports = router;

