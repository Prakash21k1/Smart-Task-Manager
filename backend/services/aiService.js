import { calculateOptimalSchedule } from './schedulingService.js';

export async function analyzeTask(openai, title, description) {
  try {
    // AI analysis for task priority and category
    const analysisResponse = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are a task analysis assistant. Analyze the task and suggest priority, category, and estimated time to complete."
        },
        {
          role: "user",
          content: `Task Title: ${title}\nDescription: ${description}\n\nPlease analyze this task and provide:\n1. Suggested priority (high/medium/low)\n2. Category (e.g., work, personal, study, health)\n3. Estimated time to complete (in hours)\n4. Brief explanation of why`
        }
      ],
      temperature: 0.7,
    });

    const analysis = analysisResponse.choices[0].message.content;
    
    // Parse the AI response (you might want to make this more robust)
    const priority = analysis.toLowerCase().includes('high') ? 'high' 
                  : analysis.toLowerCase().includes('medium') ? 'medium' 
                  : 'low';

    const category = analysis.match(/Category:?\s*(\w+)/i)?.[1]?.toLowerCase() || 'general';
    const estimatedTime = parseInt(analysis.match(/(\d+)\s*hours?/i)?.[1]) || 1;

    // Get optimal schedule suggestion
    const scheduleSuggestion = calculateOptimalSchedule(estimatedTime);

    return {
      suggestedPriority: priority,
      category,
      estimatedTime,
      scheduleSuggestion,
      aiExplanation: analysis
    };
  } catch (error) {
    console.error('Error in AI analysis:', error);
    throw error;
  }
}