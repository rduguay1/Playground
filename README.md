# Todo App

A modern, feature-rich to-do list application perfect for personal task management with a clean, intuitive interface. **No installation required** - just open the HTML file in your browser!

## Features

- **Add, Edit, Delete Tasks** - Full CRUD functionality for task management
- **Task Completion** - Mark tasks as complete with visual feedback
- **Categories** - Organize tasks by Work, Personal, Shopping, Health, or Other
- **Due Dates** - Set deadlines with overdue highlighting
- **Priority Levels** - Low, Medium, High priorities with color-coded indicators
- **Search** - Find tasks quickly by title or description
- **Advanced Filtering** - Filter by category, status, and priority
- **Auto-Save** - All tasks automatically saved to browser's Local Storage
- **Modern UI** - Clean, beautiful interface with smooth transitions
- **Responsive Design** - Works on desktop and mobile devices

## How to Use

**Simply double-click the `index.html` file to open the application in your browser.**

That's it! No installation, no setup, no command line needed.

### Adding a Task
1. Click the "+ Add Task" button
2. Fill in the task details:
   - Title (required)
   - Description (optional)
   - Category
   - Priority
   - Due Date (optional)
3. Click "Save Task"

### Managing Tasks
- **Complete a task**: Click the circle checkbox
- **Edit a task**: Click the "Edit" button
- **Delete a task**: Click the "Delete" button

### Filtering Tasks
Use the filter bar to:
- Search by title or description
- Filter by category
- Filter by status (All, Active, Completed)
- Filter by priority level

Tasks are automatically sorted by priority (High → Medium → Low) and then by due date.

## Data Persistence

All tasks are automatically saved to your browser's Local Storage. Your data will persist even after closing the browser or refreshing the page. No database or backend required!

## Browser Support

Works in all modern browsers:
- Chrome/Edge
- Firefox
- Safari
- Opera

## File Structure

```
todo-app/
├── index.html    # The application (open this file!)
└── README.md     # This file
```

## Technical Details

Built with pure HTML, CSS, and JavaScript - no frameworks, no build tools, no dependencies. This makes it:
- Extremely fast and lightweight
- Easy to use - just open the HTML file
- No installation required
- Works offline
- Data stored locally in your browser

## How to Use

### Adding a Task
1. Click the "Add Task" button in the top right
2. Fill in the task details:
   - Title (required)
   - Description (optional)
   - Category
   - Priority
   - Due Date (optional)
3. Click "Add Task"

### Managing Tasks
- **Complete a task**: Click the circle icon next to the task
- **Edit a task**: Click the pencil icon
- **Delete a task**: Click the trash icon

### Filtering Tasks
Use the filter bar to:
- Search by title or description
- Filter by category
- Filter by status (All, Active, Completed)
- Filter by priority level

Tasks are automatically sorted by priority (High → Medium → Low) and then by due date.

## Data Persistence

All tasks are automatically saved to your browser's Local Storage. Your data will persist even after closing the browser or refreshing the page. No database or backend required!

## File Structure

```
todo-app/
├── index.html              # HTML entry point
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # TailwindCSS configuration
├── postcss.config.js       # PostCSS configuration
├── README.md               # This file
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # Main application component
    ├── index.css           # Global styles with Tailwind
    └── components/
        ├── TaskList.jsx    # Task list display
        ├── TaskItem.jsx    # Individual task component
        ├── TaskForm.jsx    # Add/edit task form
        └── FilterBar.jsx   # Search and filter controls
```

## Browser Support

Works in all modern browsers that support:
- ES6+ JavaScript
- Local Storage API
- CSS Grid and Flexbox

## License

This is a personal project for educational and personal use.
