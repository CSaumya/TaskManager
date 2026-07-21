# Task Manager App

## Overview

This is a Task Manager web application built using HTML, CSS, and JavaScript. Users can create, edit, complete, and delete tasks. The application also supports dark mode and stores task data in Local Storage so that tasks remain available after refreshing the page.

---

## Features

* Create new tasks
* Edit existing tasks
* Delete tasks
* Mark tasks as completed
* Separate Active and Completed task sections
* Dark mode toggle
* Local Storage persistence
* Responsive and interactive UI

---

# Concepts Used

## 1. HTML Parsing

When the browser loads `index.html`, it reads the HTML code and converts it into a structured representation called the **DOM Tree**.

Example:

```html
<div class="task-card">
    <h1>Task Name</h1>
</div>
```

The browser parses this markup and creates corresponding DOM nodes that JavaScript can access and manipulate.

---

## 2. Tokenization

Tokenization is a step in the browser's parsing process.

The browser breaks HTML into smaller pieces called **tokens**.

Example:

```html
<h1>Task Manager</h1>
```

Produces tokens such as:

* Opening tag: `<h1>`
* Text content: `Task Manager`
* Closing tag: `</h1>`

These tokens are then used to build the DOM Tree.

---

## 3. DOM Tree

The **Document Object Model (DOM)** is a tree-like representation of the HTML document.

Example:

```
Document
│
└── html
    │
    ├── head
    │
    └── body
         │
         ├── nav
         │
         └── main
              │
              ├── tasks
              │
              └── form
```

In this project, JavaScript interacts with the DOM using:

```javascript
document.querySelector()
document.querySelectorAll()
```

Examples:

```javascript
const addBtn = document.querySelector('#addTask-btn');
const tasks = document.querySelector('.tasks');
```

---

## 4. CSSOM Tree

The browser parses CSS and creates a **CSS Object Model (CSSOM)**.

Example:

```css
.task-card {
    border-radius: 20px;
    padding: 20px;
}
```

The browser converts CSS rules into an internal CSSOM structure.

The CSSOM determines:

* Colors
* Fonts
* Layout
* Spacing
* Visibility
* Animations

---

## 5. Render Tree

The browser combines:

* DOM Tree
* CSSOM Tree

to create the **Render Tree**.

The Render Tree contains only visible elements that need to be displayed on the screen.

Example:

```
DOM Tree
    +
CSSOM Tree
    =
Render Tree
```

The Render Tree is responsible for displaying:

* Navigation bar
* Task cards
* Form modal
* Buttons
* Dark mode styles

Whenever tasks are added or removed, the browser updates the Render Tree and repaints the screen.

---

## 6. Event Bubbling

Event Bubbling means an event starts from the target element and travels upward through its ancestors.

Example:

```javascript
button.addEventListener('click', () => {
    console.log('Button clicked');
});
```

Flow:

```
Button
  ↑
Parent Div
  ↑
Body
  ↑
Document
```

In this project, clicking buttons such as:

* Create
* Edit
* Delete
* Complete

triggers click events that bubble up through the DOM.

---

## 7. Event Capturing

Event Capturing is the opposite of bubbling.

The event travels from the top of the DOM tree down to the target element.

Flow:

```
Document
  ↓
Body
  ↓
Div
  ↓
Button
```

Example:

```javascript
element.addEventListener(
    'click',
    handler,
    true
);
```

The third parameter `true` enables capturing mode.

Although this project primarily uses bubbling, understanding capturing helps explain the complete event flow.

---

## 8. Event Delegation

Event Delegation is a technique where a parent element handles events for its child elements.

Instead of attaching separate event listeners to every task card button, one listener can be attached to the parent container.

Example:

```javascript
tasks.addEventListener('click', (event) => {

    if(event.target.classList.contains('delete-btn')){
        // Delete task
    }

});
```

Benefits:

* Better performance
* Less memory usage
* Works for dynamically created elements

Task cards in this project are generated dynamically, making event delegation a useful optimization technique.

---

## 9. Local Storage

Local Storage allows data to persist even after the browser is refreshed.

Saving tasks:

```javascript
localStorage.setItem(
    'tasks',
    JSON.stringify(tasksArr)
);
```

Loading tasks:

```javascript
const tasksArr =
JSON.parse(localStorage.getItem('tasks')) || [];
```

This ensures tasks remain available between sessions.

---

## Project Workflow

1. Browser parses HTML and creates the DOM Tree.
2. Browser parses CSS and creates the CSSOM Tree.
3. DOM + CSSOM create the Render Tree.
4. JavaScript selects DOM elements.
5. User interacts with buttons.
6. Events are triggered and propagated through the DOM.
7. Tasks are updated in memory.
8. Local Storage saves task data.
9. UI re-renders to reflect changes.

---

## Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* DOM Manipulation
* Local Storage API

---

## Future Improvements

* Search tasks
* Filter by status
* Drag and drop task sorting
* Due dates
* Task priorities
* Notifications
* Backend integration
* User authentication

---

## Author

Developed as a frontend project to practice:

* DOM Manipulation
* Event Handling
* Local Storage
* Dynamic Rendering
* Browser Rendering Concepts
* Modern JavaScript
