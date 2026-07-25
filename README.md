# React Basics Projects

A collection of beginner-friendly React projects built while learning React fundamentals. This repository demonstrates the core concepts of React including JSX, Functional Components, Props, useState, Event Handling, Conditional Rendering, List Rendering, Component Reusability, and Tailwind CSS.

---

## 📖 About This Repository

This repository contains four beginner React projects developed to strengthen my understanding of React fundamentals. Each project focuses on different React concepts and is implemented as a separate reusable component.

Instead of creating multiple React applications, all projects are organized inside a single React project using separate components. The active project is rendered through `App.jsx`.

---

# 🚀 Projects Included

## 1️⃣ Counter App

A simple counter application built using React state management.

### Features

- Increment Counter
- Decrement Counter
- Reset Counter
- Functional State Updates
- Responsive UI
- Tailwind CSS Styling

### React Concepts Practiced

- JSX
- Functional Components
- useState Hook
- Event Handling
- Functional Updates
- State Management
- Tailwind CSS

![alt text](image-2.png)
---

## 2️⃣ Background Color Changer

A simple application that changes the page background color dynamically.

### Features

- Multiple Color Buttons
- Dynamic Background Color
- Interactive User Interface
- Responsive Design

### React Concepts Practiced

- useState Hook
- Event Handling
- Dynamic Styling
- Conditional Rendering
- Tailwind CSS
![alt text](image-3.png)
---

## 3️⃣ User Card

A reusable User Card component created to understand how React components communicate using Props.

### Features

- Reusable User Card Component
- Profile Image
- User Name
- Profession
- Email Address
- View Profile Button
- Multiple User Cards
- Responsive Layout

### React Concepts Practiced

- JSX
- Functional Components
- Props
- Parent to Child Data Passing
- Component Reusability
- Rendering Multiple Components
- Passing Dynamic Data through Props
- Tailwind CSS

### Implementation

The `UserCard` component is created once and reused multiple times by passing different prop values from the parent component (`App.jsx`).

Example:

```jsx
<UserCard
  name="Tahira Batool"
  profession="Web Developer | BSCS Student"
  email="tahira@gmail.com"
  image="profile-image-url"
/>
```

This project helped me understand how reusable components work and how data is passed from a parent component to child components using Props.
![alt text](image-4.png)
---

## 4️⃣ Todo App

A beginner-friendly Todo application for managing daily tasks.

### Features

- Add Task
- Delete Task
- Empty Input Validation
- Dynamic Task Rendering
- Responsive UI
- Clean Layout

### React Concepts Practiced

- useState Hook
- Controlled Components
- Event Handling
- Array map()
- Array filter()
- Spread Operator (...)
- Conditional Rendering
- State Updates
- Tailwind CSS
![alt text](image-5.png)
---

# 📁 Project Structure

```
src/
│
├── components/
│   ├── CounterApp.jsx
│   ├── BackgroundChanger.jsx
│   ├── UserCard.jsx
│   └── TodoApp.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

# ▶️ Running Different Projects

Only one project is rendered at a time through **App.jsx**.

Example:

```jsx
import CounterApp from "./components/CounterApp";

function App() {
  return <CounterApp />;
}

export default App;
```

To run another project, simply replace the imported component.

Examples:

```jsx
import BackgroundChanger from "./components/BackgroundChanger";
```

```jsx
import UserCard from "./components/UserCard";
```

```jsx
import TodoApp from "./components/TodoApp";
```

---

# 🛠 Technologies Used

- React
- Vite
- JavaScript (ES6+)
- JSX
- Tailwind CSS

---

# 📚 React Concepts Covered

Throughout these projects, I practiced:

- JSX
- Functional Components
- Component Reusability
- Props
- Parent to Child Data Passing
- useState
- Controlled Components
- Event Handling
- Functional State Updates
- Conditional Rendering
- List Rendering
- Array map()
- Array filter()
- Spread Operator (...)
- Dynamic Styling
- Tailwind CSS
- State Management

---

# 💻 Installation

Clone the repository:

```bash
git clone https://github.com/your-username/react-basics-projects.git
```

Navigate to the project directory:

```bash
cd react-basics-projects
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

---

# 🎯 Learning Outcomes

After completing these projects, I gained hands-on experience with:

- Building reusable React components
- Managing component state using useState
- Passing data using Props
- Handling user interactions
- Rendering dynamic lists using map()
- Removing items using filter()
- Updating arrays using the Spread Operator
- Building controlled form inputs
- Creating responsive user interfaces
- Styling applications with Tailwind CSS
- Organizing React projects using reusable components

---

# 🔮 Future Improvements

- Todo App with Local Storage
- Edit Task Feature
- Mark Task as Completed
- Dark Mode
- useEffect Integration
- React Router
- API Integration
- Form Validation
- Better Responsive Design

---

# 👩‍💻 Author

**Tahira Batool**

BS Computer Science Student

Aspiring Full Stack Web Developer

Passionate about React, JavaScript, Flutter, AI, and Web Development.

---

## ⭐ Support

If you found this repository helpful, please consider giving it a **Star** on GitHub.

Thank you for visiting this repository!