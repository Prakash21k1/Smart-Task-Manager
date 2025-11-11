import React, { useState } from 'react';
import { 
  Paper, 
  TextField, 
  Button, 
  Box, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem,
  CircularProgress,
  Alert,
  Collapse,
  Typography,
  Chip
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { analyzeTask } from '../services/aiService';

const AddTaskForm = ({ onAddTask }) => {
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: null,
    category: 'general'
  });

  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);

  const handleGetSuggestions = async () => {
    if (!newTask.title.trim()) return;

    setIsAnalyzing(true);
    setError(null);
    
    try {
      const analysis = await analyzeTask(newTask.title, newTask.description);
      setAiSuggestion(analysis);
      setNewTask(prev => ({
        ...prev,
        priority: analysis.suggestedPriority,
        category: analysis.category,
        dueDate: analysis.scheduleSuggestion.suggestedEndDate
      }));
    } catch (err) {
      setError('Failed to get AI suggestions. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;

    onAddTask({
      ...newTask,
      id: Date.now(),
      completed: false
    });

    // Reset form and suggestions
    setNewTask({
      title: '',
      description: '',
      priority: 'medium',
      dueDate: null,
      category: 'general'
    });
    setAiSuggestion(null);
  };

  return (
    <Paper sx={{ p: 3, mb: 3, maxWidth: '500px', width: '100%' }}>
      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Task Title"
          value={newTask.title}
          onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          margin="normal"
          required
        />
        
        <TextField
          fullWidth
          label="Description"
          value={newTask.description}
          onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
          margin="normal"
          multiline
          rows={2}
        />

        <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
          <FormControl fullWidth>
            <InputLabel>Priority</InputLabel>
            <Select
              value={newTask.priority}
              label="Priority"
              onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
            >
              <MenuItem value="low">Low</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="high">High</MenuItem>
            </Select>
          </FormControl>

          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label="Due Date"
              value={newTask.dueDate}
              onChange={(date) => setNewTask({ ...newTask, dueDate: date })}
            />
          </LocalizationProvider>
        </Box>

        <Collapse in={!!error}>
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        </Collapse>

        <Collapse in={!!aiSuggestion}>
          <Paper variant="outlined" sx={{ p: 2, mt: 2, bgcolor: 'background.default' }}>
            <Typography variant="subtitle2" gutterBottom>
              AI Suggestions:
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              <Chip label={`Priority: ${aiSuggestion?.suggestedPriority || 'N/A'}`} color="primary" variant="outlined" />
              <Chip label={`Category: ${aiSuggestion?.category || 'N/A'}`} color="secondary" variant="outlined" />
              <Chip label={`Est. Time: ${aiSuggestion?.estimatedTime || 'N/A'} hours`} color="info" variant="outlined" />
            </Box>
            {aiSuggestion?.aiExplanation && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {aiSuggestion.aiExplanation}
              </Typography>
            )}
          </Paper>
        </Collapse>

        <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
          <Button
            variant="outlined"
            color="secondary"
            onClick={handleGetSuggestions}
            disabled={!newTask.title.trim() || isAnalyzing}
            sx={{ flex: 1 }}
          >
            {isAnalyzing ? <CircularProgress size={24} /> : 'Get AI Suggestions'}
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ flex: 1 }}
            disabled={!newTask.title.trim()}
          >
            Add Task
          </Button>
        </Box>
      </form>
    </Paper>
  );
};

export default AddTaskForm;
