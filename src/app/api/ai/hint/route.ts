import { NextRequest, NextResponse } from 'next/server';
import { getHint } from '../../../../services/aiClient';

export async function POST(request: NextRequest) {
  try {
    const { problem } = await request.json();
    if (!problem) {
      return NextResponse.json({ error: 'Problem description is required' }, { status: 400 });
    }
    const hint = await getHint(problem);
    return NextResponse.json({ hint });
  } catch (error: any) {
    console.error('Error getting hint:', error);

    // Handle specific OpenAI errors
    if (error.message?.includes('quota exceeded')) {
      return NextResponse.json({
        error: 'AI service temporarily unavailable due to quota limits. Please try again later or contact support.',
        details: 'OpenAI API quota exceeded'
      }, { status: 429 });
    }

    if (error.message?.includes('API key')) {
      return NextResponse.json({
        error: 'AI service configuration error. Please contact support.',
        details: 'API key configuration issue'
      }, { status: 500 });
    }

    return NextResponse.json({
      error: 'Failed to generate hint. Please try again.',
      details: error.message
    }, { status: 500 });
  }
}