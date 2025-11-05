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

    const findings = [];
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);

    // Simulate plagiarism detection
    const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim().length > 0);

    paragraphs.forEach((paragraph, paragraphIndex) => {
      const trimmedParagraph = paragraph.trim();
      
      // Look for long sentences that might be copied
      if (trimmedParagraph.length > 200) {
        const potentialMatches = [
          "according to research",
          "studies have shown",
          "research indicates",
          "it is well known",
          "it has been established"
        ];

        potentialMatches.forEach(matchPhrase => {
          if (trimmedParagraph.toLowerCase().includes(matchPhrase)) {
            const startIndex = trimmedParagraph.toLowerCase().indexOf(matchPhrase);
            const contextLength = 150;
            const context = trimmedParagraph.substring(
              Math.max(0, startIndex - 50),
              startIndex + matchPhrase.length + contextLength
            );

            findings.push({
              id: `plagiarism-${paragraphIndex}-${startIndex}`,
              type: "potential_plagiarism",
              severity: "medium",
              matchType: "similar_phrase",
              similarity: Math.random() * 0.3 + 0.7, // 70-100% similarity
              source: "Academic Database (Simulated)",
              excerpt: context,
              position: {
                paragraph: paragraphIndex,
                character: startIndex,
                length: matchPhrase.length
              },
              suggestion: "Consider adding proper citation or rephrasing this content"
            });
          }
        });
      }

      // Look for exact sentence matches (simulated)
      sentences.forEach((sentence, sentenceIndex) => {
        if (sentence.length > 50 && Math.random() > 0.7) { // 30% chance of false positive for demo
          findings.push({
            id: `sentence-${paragraphIndex}-${sentenceIndex}`,
            type: "similar_sentence",
            severity: "low",
            matchType: "sentence_similarity",
            similarity: Math.random() * 0.4 + 0.6, // 60-100% similarity
            source: "Published Literature (Simulated)",
            excerpt: sentence.trim(),
            position: {
              paragraph: paragraphIndex,
              sentence: sentenceIndex
            },
            suggestion: "Review this sentence for potential similarity to published work"
          });
        }
      });
    });

    // Calculate similarity score
    const totalWords = text.split(/\s+/).length;
    const plagiarizedWords = findings.reduce((acc, finding) => {
      return acc + (finding.excerpt ? finding.excerpt.split(/\s+/).length : 0);
    }, 0);
    
    const similarityScore = Math.min((plagiarizedWords / totalWords) * 100, 100);

    // Generate recommendations
    const recommendations = [];
    
    if (similarityScore > 25) {
      recommendations.push({
        type: "high_similarity",
        message: "High similarity detected. Consider extensive rewriting and adding proper citations.",
        priority: "high"
      });
    } else if (similarityScore > 10) {
      recommendations.push({
        type: "moderate_similarity", 
        message: "Moderate similarity detected. Review highlighted sections for proper attribution.",
        priority: "medium"
      });
    } else {
      recommendations.push({
        type: "low_similarity",
        message: "Low similarity detected. Your work appears to be original.",
        priority: "low"
      });
    }

    return NextResponse.json({
      success: true,
      findings,
      similarityScore: Math.round(similarityScore * 100) / 100,
      summary: {
        totalFindings: findings.length,
        highSeverity: findings.filter(f => f.severity === 'high').length,
        mediumSeverity: findings.filter(f => f.severity === 'medium').length,
        lowSeverity: findings.filter(f => f.severity === 'low').length,
        uniqueSources: [...new Set(findings.map(f => f.source))].length
      },
      recommendations,
      analyzedText: text,
      analyzedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('Plagiarism analysis error:', error);
    return NextResponse.json(
      { error: 'Internal server error during plagiarism analysis' },
      { status: 500 }
    );
  }
}