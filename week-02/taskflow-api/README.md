
# TaskFlow API and CLI - Week 2

## Overview

TaskFlow is a Node.js project that provides an API and a command-line task manager.

In Week 2, a CLI task manager was added to allow users to create, view, complete, and delete tasks.

## Technologies Used

- Node.js
- JavaScript
- JSON
- Node.js File System (fs/promises)

## Project Structure

```text
taskflow-api/
├── package.json
├── server.js
├── fetch.js
├── cli.js
├── tasks.js
├── storage.js
├── tasks.json
└── README.md
```

## CLI Features

The command-line task manager supports four operations:

1. Add a new task.
2. List all tasks.
3. Mark a task as completed.
4. Delete a task.

## How to Run

Make sure Node.js is installed.

Run the following commands inside the project folder.

### Add a task

```bash
node cli.js add "Complete my assignment"
```

### List all tasks

```bash
node cli.js list
```

### Mark a task as completed

```bash
node cli.js done 1
```

### Delete a task

```bash
node cli.js delete 1
```

## Data Storage

Tasks are stored in `tasks.json`.

The project uses asynchronous file operations to read and write task data. Tasks remain saved when the CLI is restarted.

## Error Handling

The CLI handles:

- Invalid commands.
- Empty task names.
- Invalid task IDs.
- Tasks that cannot be found.
- File reading and writing errors.

## Testing

The following operations were tested:

- Adding tasks.
- Listing tasks.
- Completing tasks.
- Deleting tasks.
- Checking task persistence after restarting the CLI.
- Testing invalid inputs.

## Week 2 Learning Outcomes

- Working with asynchronous JavaScript.
- Using Node.js file system operations.
- Reading and writing JSON files.
- Creating reusable functions.
- Handling command-line arguments.
- Handling errors in Node.js.
