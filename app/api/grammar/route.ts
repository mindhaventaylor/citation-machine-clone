import { NextRequest, NextResponse } from 'next/server';
import { grammarRules } from '../../../../lib/data/grammar-rules.json';

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Text is required and must be a string' },
        { status: 400 }
      );
    }

    const issues = [];
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);

    // Analyze each sentence for grammar issues
    sentences.forEach((sentence, sentenceIndex) => {
      const trimmedSentence = sentence.trim();
      
      grammarRules.grammarRules.forEach(rule => {
        const regex = new RegExp(rule.pattern, 'gi');
        const matches = trimmedSentence.match(regex);
        
        if (matches) {
          matches.forEach(match => {
            const startIndex = trimmedSentence.toLowerCase().indexOf(match.toLowerCase());
            const endIndex = startIndex + match.length;
            
            issues.push({
              id: `${rule.id}-${sentenceIndex}-${startIndex}`,
              type: rule.type,
              category: rule.category,
              severity: rule.severity,
              message: rule.error,
              suggestion: rule.suggestion,
              text: match,
              position: {
                sentence: sentenceIndex,
                start: startIndex,
                end: endIndex,
              },
              context: trimmedSentence
            });
          });
        }
      });
    });

    // Calculate summary statistics
    const summary = {
      totalIssues: issues.length,
      grammarIssues: issues.filter(i => i.type === 'grammar').length,
      plagiarismIssues: issues.filter(i => i.type === 'plagiarism').length,
      severityCounts: {
        high: issues.filter(i => i.severity === 'high').length,
        medium: issues.filter(i => i.severity === 'medium').length,
        low: issues.filter(i => i.severity === 'low').length,
      },
      categories: [...new Set(issues.map(i => i.category))]
    };

    return NextResponse.json({
      success: true,
      issues,
      summary,
      analyzedText: text,
      analyzedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('Grammar analysis error:', error);
    return NextResponse.json(
      { error: 'Internal server error during grammar analysis' },
      { status: 500 }
    );
  }
}