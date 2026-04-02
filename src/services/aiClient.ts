import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const explainProblem = async (problem: string): Promise<string> => {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'user',
          content: `Explain this DSA problem with intuition, brute force, optimal approach, and pattern.\n\nProblem: ${problem}`,
        },
      ],
    });
    return response.choices[0]?.message?.content || 'No explanation available.';
  } catch (error: any) {
    if (error?.status === 429 && error?.code === 'insufficient_quota') {
      throw new Error('OpenAI API quota exceeded. Please check your OpenAI account billing and usage limits.');
    }
    if (error?.status === 401) {
      throw new Error('OpenAI API key is invalid or missing. Please check your API key configuration.');
    }
    if (error?.status === 400) {
      throw new Error('Invalid request to OpenAI API. Please try again.');
    }
    throw new Error(`OpenAI API error: ${error?.message || 'Unknown error'}`);
  }
};

export const getHint = async (problem: string): Promise<string> => {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'user',
          content: `Give a hint without revealing full solution for this DSA problem.\n\nProblem: ${problem}`,
        },
      ],
    });
    return response.choices[0]?.message?.content || 'No hint available.';
  } catch (error: any) {
    if (error?.status === 429 && error?.code === 'insufficient_quota') {
      throw new Error('OpenAI API quota exceeded. Please check your OpenAI account billing and usage limits.');
    }
    if (error?.status === 401) {
      throw new Error('OpenAI API key is invalid or missing. Please check your API key configuration.');
    }
    if (error?.status === 400) {
      throw new Error('Invalid request to OpenAI API. Please try again.');
    }
    throw new Error(`OpenAI API error: ${error?.message || 'Unknown error'}`);
  }
};

export const identifyPattern = async (problem: string): Promise<string> => {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'user',
          content: `Identify the most likely DSA pattern for this problem.\n\nProblem: ${problem}`,
        },
      ],
    });
    return response.choices[0]?.message?.content || 'No pattern identified.';
  } catch (error: any) {
    if (error?.status === 429 && error?.code === 'insufficient_quota') {
      throw new Error('OpenAI API quota exceeded. Please check your OpenAI account billing and usage limits.');
    }
    if (error?.status === 401) {
      throw new Error('OpenAI API key is invalid or missing. Please check your API key configuration.');
    }
    if (error?.status === 400) {
      throw new Error('Invalid request to OpenAI API. Please try again.');
    }
    throw new Error(`OpenAI API error: ${error?.message || 'Unknown error'}`);
  }
};