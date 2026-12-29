
# TaskFlow - Week 2

TaskFlow is a simple task management application built with Node.js. This Week 2 update adds a Command Line Interface (CLI) that allows users to manage tasks directly from the terminal.

## Features

- Add new tasks.
- View all saved tasks.
- Mark tasks as completed.
- Delete tasks.
- Store tasks in a JSON file.
- Keep tasks saved even after restarting the CLI.
- Display helpful messages for invalid commands and inputs.

## Technologies Used

- Node.js
- JavaScript
- JSON
- File System (fs/promises)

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

## Getting Started

Make sure Node.js is installed on your computer.

Open the project folder in your terminal.

## Running the CLI

You can run the CLI directly using Node.js.

### Add a task

```bash
node cli.js add "Learn JavaScript"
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

### Show available commands

```bash
node cli.js help
```

## Running Commands with npm

You can also use the CLI script defined in package.json.

```bash
npm run cli -- add "Learn JavaScript"
npm run cli -- list
npm run cli -- done 1
npm run cli -- delete 1
npm run cli -- help
```

The `--` passes the command and its arguments to the CLI program.

## Data Storage

Tasks are stored in `tasks.json` using asynchronous file operations.

The application uses reusable functions in `tasks.js` and JSON read/write functions in `storage.js`.

Tasks remain saved when the CLI is closed and reopened.

## Error Handling

The CLI displays readable messages when:

- An invalid command is entered.
- A task ID is missing or invalid.
- A task does not exist.
- A task title is empty.

## Testing

The following operations were tested:

- Adding a task.
- Listing tasks.
- Completing a task.
- Deleting a task.
- Checking that tasks persist after restarting the CLI.
- Checking help and invalid command messages.

## Learning Outcomes

Through this project, I practiced:

- Building a Node.js command-line application.
- Using asynchronous file operations.
- Reading and writing JSON data.
- Creating reusable JavaScript functions.
- Handling user input and errors.
- Working with Git and GitHub.
