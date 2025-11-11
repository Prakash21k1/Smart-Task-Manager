const API_URL = 'http://localhost:5001/api';

export async function analyzeTask(title, description) {
  try {
    const response = await fetch(`${API_URL}/analyze-task`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, description }),
    });

    if (!response.ok) {
      throw new Error('Failed to analyze task');
    }

    return await response.json();
  } catch (error) {
    console.error('Error analyzing task:', error);
    throw error;
  }
}