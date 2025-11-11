import express from 'express';
import cors from 'cors';
import OpenAI from 'openai';
import dotenv from 'dotenv';
import { analyzeTask } from './services/aiService.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Endpoint to analyze task and get suggestions
app.post('/api/analyze-task', async (req, res) => {
  try {
    const { title, description } = req.body;
    const analysis = await analyzeTask(openai, title, description);
    res.json(analysis);
  } catch (error) {
    console.error('Error analyzing task:', error);
    res.status(500).json({ error: 'Error analyzing task' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});