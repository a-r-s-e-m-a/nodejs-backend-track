import { readTasks, writeTasks } from './storage.js';

// Add a new task
export async function addTask(title) {
    if (!title || title.trim() === '') {
        throw new Error('Please enter a task name.');
    }

    const tasks = await readTasks();

    const newTask = {
        id: tasks.length === 0 ? 1 : Math.max(...tasks.map(task => task.id)) + 1,
        title: title.trim(),
        completed: false
    };

    tasks.push(newTask);
    await writeTasks(tasks);

    return newTask;
}

// Get all tasks
export async function getTasks() {
    return await readTasks();
}

// Mark a task as completed
export async function completeTask(id) {
    const tasks = await readTasks();
    const task = tasks.find(task => task.id === id);

    if (!task) {
        throw new Error('Task not found.');
    }

    task.completed = true;
    await writeTasks(tasks);

    return task;
}

// Delete a task
export async function deleteTask(id) {
    const tasks = await readTasks();
    const updatedTasks = tasks.filter(task => task.id !== id);

    if (tasks.length === updatedTasks.length) {
        throw new Error('Task not found.');
    }

    await writeTasks(updatedTasks);
}