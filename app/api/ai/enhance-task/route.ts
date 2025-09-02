import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { input } = await request.json();
    
    if (!input || typeof input !== 'string') {
      return NextResponse.json(
        { error: 'Input text is required' },
        { status: 400 }
      );
    }

    // Simulate AI enhancement (in a real app, you'd call OpenAI, Claude, etc.)
    const enhancedTask = await enhanceTaskWithAI(input);

    return NextResponse.json({
      originalInput: input,
      enhancedTitle: enhancedTask.title,
      enhancedDescription: enhancedTask.description,
      suggestedTags: enhancedTask.tags,
      suggestedPriority: enhancedTask.priority
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function enhanceTaskWithAI(input: string) {
  // This is a mock AI enhancement function
  // In a real implementation, you would call an AI service like OpenAI
  
  const lowerInput = input.toLowerCase();
  
  // Simple rule-based enhancement for demo purposes
  let title = input;
  let description = '';
  let tags: string[] = [];
  let priority: 'low' | 'medium' | 'high' = 'medium';

  // Extract and enhance title
  if (lowerInput.includes('follow up')) {
    title = `Follow up with ${extractEntity(input)}`;
    description = `Send a follow-up message or call to ${extractEntity(input)} regarding the previous discussion.`;
    tags = ['communication', 'follow-up'];
  } else if (lowerInput.includes('meeting')) {
    title = `Prepare for ${extractEntity(input) || 'team'} meeting`;
    description = `Organize agenda, prepare materials, and review previous meeting notes for the upcoming meeting.`;
    tags = ['meeting', 'preparation'];
  } else if (lowerInput.includes('review')) {
    title = `Review ${extractEntity(input) || 'documentation'}`;
    description = `Thoroughly review and provide feedback on the specified materials.`;
    tags = ['review', 'feedback'];
  } else if (lowerInput.includes('design')) {
    title = `Design ${extractEntity(input) || 'UI component'}`;
    description = `Create wireframes, mockups, and design specifications for the requested design work.`;
    tags = ['design', 'ui/ux'];
  } else if (lowerInput.includes('code') || lowerInput.includes('develop')) {
    title = `Develop ${extractEntity(input) || 'feature'}`;
    description = `Implement the requested functionality with proper testing and documentation.`;
    tags = ['development', 'coding'];
  } else if (lowerInput.includes('test')) {
    title = `Test ${extractEntity(input) || 'application'}`;
    description = `Perform comprehensive testing including unit tests, integration tests, and user acceptance testing.`;
    tags = ['testing', 'qa'];
  } else if (lowerInput.includes('deploy')) {
    title = `Deploy ${extractEntity(input) || 'application'}`;
    description = `Deploy the application to production environment with proper monitoring and rollback plan.`;
    tags = ['deployment', 'devops'];
  } else {
    // Generic enhancement
    title = capitalizeFirst(input);
    description = `Complete the task: ${input}`;
    tags = ['general'];
  }

  // Determine priority based on keywords
  if (lowerInput.includes('urgent') || lowerInput.includes('asap') || lowerInput.includes('critical')) {
    priority = 'high';
  } else if (lowerInput.includes('low') || lowerInput.includes('optional') || lowerInput.includes('nice to have')) {
    priority = 'low';
  }

  return {
    title,
    description,
    tags,
    priority
  };
}

function extractEntity(input: string): string {
  // Simple entity extraction - in a real AI implementation, this would be more sophisticated
  const words = input.split(' ');
  
  // Look for common patterns
  for (let i = 0; i < words.length; i++) {
    if (words[i].toLowerCase() === 'with' && i + 1 < words.length) {
      return words[i + 1];
    }
    if (words[i].toLowerCase() === 'for' && i + 1 < words.length) {
      return words[i + 1];
    }
  }
  
  return '';
}

function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

