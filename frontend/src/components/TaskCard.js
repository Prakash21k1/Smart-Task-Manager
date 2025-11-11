import React from 'react';
import { Card, CardContent, Typography, Checkbox, Button, Box, Chip } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import FlagIcon from '@mui/icons-material/Flag';
import { format } from 'date-fns';

const TaskCard = ({ 
  title, 
  description, 
  completed, 
  priority, 
  dueDate, 
  onComplete, 
  onDelete 
}) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  return (
    <Card sx={{ 
      maxWidth: 345,
      margin: '16px',
      transition: 'transform 0.2s',
      '&:hover': {
        transform: 'scale(1.02)'
      }
    }}>
      <CardContent>
        <Box display="flex" alignItems="center" mb={1}>
          <Checkbox
            checked={completed}
            onChange={onComplete}
            color="primary"
          />
          <Typography 
            variant="h6" 
            component="div"
            sx={{
              textDecoration: completed ? 'line-through' : 'none',
              color: completed ? 'text.secondary' : 'text.primary'
            }}
          >
            {title}
          </Typography>
        </Box>

        <Typography 
          variant="body2" 
          color="text.secondary"
          sx={{ mb: 2, ml: 4 }}
        >
          {description}
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, mb: 2, ml: 4 }}>
          {priority && (
            <Chip
              icon={<FlagIcon />}
              label={priority.charAt(0).toUpperCase() + priority.slice(1)}
              color={getPriorityColor(priority)}
              size="small"
            />
          )}
          {dueDate && (
            <Chip
              icon={<AccessTimeIcon />}
              label={format(new Date(dueDate), 'MMM d, yyyy')}
              variant="outlined"
              size="small"
            />
          )}
        </Box>

        <Button
          variant="contained"
          color="error"
          startIcon={<DeleteIcon />}
          onClick={onDelete}
          size="small"
          sx={{ ml: 4 }}
        >
          Delete
        </Button>
      </CardContent>
    </Card>
  );
};

export default TaskCard;