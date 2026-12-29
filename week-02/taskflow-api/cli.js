import {
    addTask,
    getTasks,
    completeTask,
    deleteTask
} from './tasks.js';

async function runCLI() {
    const command = process.argv[2];
    const argument = process.argv[3];

    try {
        if (command === 'add') {
            const task = await addTask(process.argv.slice(3).join(' '));
            console.log('Task added:', task.title);

        } else if (command === 'list') {
            const tasks = await getTasks();

            if (tasks.length === 0) {
                console.log('No tasks found.');
            } else {
                tasks.forEach(task => {
                    const status = task.completed ? 'Done' : 'Not done';
                    console.log(`${task.id}. ${task.title} - ${status}`);
                });
            }

        } else if (command === 'done') {
            const id = Number(argument);

            if (!Number.isInteger(id) || id <= 0) {
                throw new Error('Please provide a valid task ID.');
            }

            await completeTask(id);
            console.log('Task completed!');

        } else if (command === 'delete') {
            const id = Number(argument);

            if (!Number.isInteger(id) || id <= 0) {
                throw new Error('Please provide a valid task ID.');
            }

            await deleteTask(id);
            console.log('Task deleted!');

        } else {
            console.log('Invalid command.');
            console.log('Use: add, list, done, or delete.');
        }

    } catch (error) {
        console.log('Error:', error.message);
    }
}

runCLI();