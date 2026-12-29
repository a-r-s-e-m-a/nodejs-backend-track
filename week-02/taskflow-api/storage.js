
import { readFile, writeFile } from 'node:fs/promises';

const fileName = 'tasks.json';

export async function readTasks() {
    try {
        const data = await readFile(fileName, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            return [];
        }

        throw new Error('Could not read tasks file.');
    }
}

export async function writeTasks(tasks) {
    try {
        const data = JSON.stringify(tasks, null, 2);
        await writeFile(fileName, data);
    } catch (error) {
        throw new Error('Could not save tasks.');
    }
}
