// Simple API test for Citation Machine Clone
const testGrammarAPI = async () => {
  try {
    const testText = "This is a test sentence with errors. The cat runs quickly.";
    
    const response = await fetch('/api/grammar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text: testText }),
    });

    const result = await response.json();
    
    if (response.ok) {
      console.log('✅ Grammar API test passed');
      console.log('Issues found:', result.summary?.totalIssues || 0);
      return true;
    } else {
      console.log('❌ Grammar API test failed:', result.error);
      return false;
    }
  } catch (error) {
    console.log('❌ Grammar API test error:', error);
    return false;
  }
};

const testPlagiarismAPI = async () => {
  try {
    const testText = "According to research, climate change is a global phenomenon that affects many ecosystems.";
    
    const response = await fetch('/api/plagiarism', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text: testText }),
    });

    const result = await response.json();
    
    if (response.ok) {
      console.log('✅ Plagiarism API test passed');
      console.log('Similarity score:', result.similarityScore);
      return true;
    } else {
      console.log('❌ Plagiarism API test failed:', result.error);
      return false;
    }
  } catch (error) {
    console.log('❌ Plagiarism API test error:', error);
    return false;
  }
};

const testCitationAPI = async () => {
  try {
    const testData = {
      sourceType: 'book',
      citationStyle: 'apa',
      sourceData: {
        authors: 'Smith, J. A.',
        title: 'Test Book',
        publisher: 'Academic Press',
        year: '2023'
      }
    };
    
    const response = await fetch('/api/citation', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData),
    });

    const result = await response.json();
    
    if (response.ok) {
      console.log('✅ Citation API test passed');
      console.log('Generated citation:', result.citation);
      return true;
    } else {
      console.log('❌ Citation API test failed:', result.error);
      return false;
    }
  } catch (error) {
    console.log('❌ Citation API test error:', error);
    return false;
  }
};

// Export functions for use in browser console or testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { testGrammarAPI, testPlagiarismAPI, testCitationAPI };
}