
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);
const fileName = path.join(currentDirectory, 'tasks.json');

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
        await writeFile(fileName, data, 'utf8');
    } catch (error) {
        throw new Error('Could not save tasks.');
    }
}
