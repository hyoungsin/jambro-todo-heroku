const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema(
	{
		title: {
			type: String,
			required: true,
			trim: true,
			maxlength: 200,
		},
		description: {
			type: String,
			trim: true,
			maxlength: 1000,
			default: '',
		},
		completed: {
			type: Boolean,
			default: false,
		},
		priority: {
			type: String,
			enum: ['low', 'medium', 'high'],
			default: 'medium',
		},
		dueDate: {
			type: Date,
			default: null,
		},
		category: {
			type: String,
			trim: true,
			maxlength: 50,
			default: 'general',
		},
		tags: {
			type: [String],
			default: [],
		},
	},
	{
		timestamps: true, // createdAt, updatedAt 자동 생성
	}
);

// 인덱스 추가 (검색 성능 향상)
todoSchema.index({ completed: 1, createdAt: -1 });
todoSchema.index({ dueDate: 1 });

module.exports = mongoose.model('Todo', todoSchema);

