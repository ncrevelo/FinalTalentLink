import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { prompt, systemPrompt } = body;

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    const apiKey = "AIzaSyC5WUTIcf27eMbT7JMJMsUHEx-fqu_z8WM";
    if (!apiKey) {
      // Fallback for development without API key if needed, or just error out
      if (process.env.NODE_ENV === 'development' && process.env.GEMINI_FAKE === 'true') {
         return NextResponse.json({
            id: Date.now().toString(),
            text: `[MOCK] Gemini response to: ${prompt}`
         });
      }

      return NextResponse.json(
        { error: 'GEMINI_API_KEY is not set' },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    
    // Configure the model
    const modelParams: any = { 
      model: "gemini-2.5-flash-lite"
    };
    
    // Add system instruction if provided
    if (systemPrompt) {
      modelParams.systemInstruction = systemPrompt;
    }

    const model = genAI.getGenerativeModel(modelParams);

    // Generate content
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({
      id: Date.now().toString(),
      text: text
    });

  } catch (error: any) {
    console.error('Error calling Gemini API:', error);
    return NextResponse.json(
      { error: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
