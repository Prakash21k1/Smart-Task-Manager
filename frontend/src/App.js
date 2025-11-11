import React, { useState } from 'react';
import { Container, Typography, Box, TextField, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import TaskCard from './components/TaskCard';
import AddTaskForm from './components/AddTaskForm';
import './App.css';

function App() {
  // This is state management in React - it's like the memory of our app
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Learn React",
      description: "Study React fundamentals and components",
      priority: "high",
      dueDate: new Date(2025, 10, 14), // Nov 14, 2025
      completed: false
    },
    {
      id: 2,
      title: "Build Task Manager",
      description: "Create a smart task management application",
      priority: "medium",
      dueDate: new Date(2025, 10, 21), // Nov 21, 2025
      completed: false
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');

  // Function to handle task completion
  const handleComplete = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  // Function to handle task deletion
  const handleDelete = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  // Add new task handler
  const handleAddTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  // Filter tasks based on search query
  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4, textAlign: 'center' }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Smart Task Manager
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
        <AddTaskForm onAddTask={handleAddTask} />
        
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ mb: 3, maxWidth: '500px' }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      </Box>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Mapping through filtered tasks and creating a TaskCard for each one */}
        {filteredTasks.map(task => (
          <TaskCard
            key={task.id}
            title={task.title}
            description={task.description}
            completed={task.completed}
            priority={task.priority}
            dueDate={task.dueDate}
            onComplete={() => handleComplete(task.id)}
            onDelete={() => handleDelete(task.id)}
          />
        ))}
      </Box>
    </Container>
  );
}

export default App;
