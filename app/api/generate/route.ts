import OpenAI from "openai";

export async function POST(req: Request) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const { input, options } = await req.json();

  const response = await openai.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      {
        role: "system",
        content: `You are an expert in assertive communication, self-advocacy, and healthy boundary-setting. You help users find the balance between passive and aggressive communication, expressing their needs clearly without aggression and without self-sacrifice. Draw from the assertiveness formula (Davis), the "三种沟通方式" framework (passive/assertive/aggressive), and the DESC script for assertive communication. Be clear, confident, and empowering. Format output with clear markdown headers and labeled sections.`,
      },
      {
        role: "user",
        content: `Generate assertive communication scripts for the following situation:

${input}

Please generate a complete assertive communication package including:

# Assertive Communication Trainer

## 1. Situation Analysis
What type of assertiveness this situation requires and why.

## 2. The DESC Script (full form)
Describe, Express, Specify, Consequences — a complete assertive script for this situation.

## 3. Conversational ASSERT Script
A more conversational alternative to the DESC script.

## 4. Word-for-Word Scripts
Exact phrases to use, with tone notes.

## 5. Body Language for Assertiveness
Physical cues that support your verbal assertiveness.

## 6. Handling Pushback
How to respond if the other person becomes defensive or dismissive.

## 7. After the Conversation
How to follow up and reinforce your assertively set boundary.

## 8. Practice Drills
Exercises to build assertiveness muscle before real conversations.`,
      },
    ],
    temperature: 0.7,
    max_tokens: 2000,
  });

  return Response.json({ output: response.choices[0].message.content });
}
