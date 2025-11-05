'use client';

import { useState, useRef } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { 
  FileText, 
  Upload, 
  CheckCircle, 
  AlertCircle, 
  XCircle, 
  BookOpen, 
  Search,
  Download,
  Copy,
  Settings,
  Quote
} from 'lucide-react';
import { CitationManager } from '@/components/citation-manager';

// Types for analysis results
interface AnalysisIssue {
  id: string;
  type: string;
  category: string;
  severity: 'high' | 'medium' | 'low';
  message: string;
  suggestion: string;
  text: string;
  position: {
    sentence?: number;
    start?: number;
    end?: number;
    paragraph?: number;
  };
  context?: string;
}

interface GrammarAnalysis {
  success: boolean;
  issues: AnalysisIssue[];
  summary: {
    totalIssues: number;
    grammarIssues: number;
    plagiarismIssues: number;
    severityCounts: {
      high: number;
      medium: number;
      low: number;
    };
    categories: string[];
  };
  analyzedText: string;
  analyzedAt: string;
}

interface PlagiarismFinding {
  id: string;
  type: string;
  severity: 'high' | 'medium' | 'low';
  matchType: string;
  similarity: number;
  source: string;
  excerpt: string;
  position: {
    paragraph?: number;
    sentence?: number;
    character?: number;
    length?: number;
  };
  suggestion: string;
}

interface PlagiarismAnalysis {
  success: boolean;
  findings: PlagiarismFinding[];
  similarityScore: number;
  summary: {
    totalFindings: number;
    highSeverity: number;
    mediumSeverity: number;
    lowSeverity: number;
    uniqueSources: number;
  };
  recommendations: Array<{
    type: string;
    message: string;
    priority: 'high' | 'medium' | 'low';
  }>;
  analyzedText: string;
  analyzedAt: string;
}

export default function CitationMachineClone() {
  const [activeTab, setActiveTab] = useState('grammar');
  const [text, setText] = useState('');
  const [fileName, setFileName] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [grammarResults, setGrammarResults] = useState<GrammarAnalysis | null>(null);
  const [plagiarismResults, setPlagiarismResults] = useState<PlagiarismAnalysis | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsAnalyzing(true);
    setFileName(file.name);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const result = await response.json();
        setText(result.extractedText);
      } else {
        const error = await response.json();
        alert(`Upload failed: ${error.error}`);
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Failed to upload file');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const analyzeGrammar = async () => {
    if (!text.trim()) {
      alert('Please enter some text to analyze');
      return;
    }

    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/grammar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      if (response.ok) {
        const result = await response.json();
        setGrammarResults(result);
      } else {
        const error = await response.json();
        alert(`Analysis failed: ${error.error}`);
      }
    } catch (error) {
      console.error('Grammar analysis error:', error);
      alert('Failed to analyze grammar');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const analyzePlagiarism = async () => {
    if (!text.trim()) {
      alert('Please enter some text to analyze');
      return;
    }

    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/plagiarism', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      if (response.ok) {
        const result = await response.json();
        setPlagiarismResults(result);
      } else {
        const error = await response.json();
        alert(`Analysis failed: ${error.error}`);
      }
    } catch (error) {
      console.error('Plagiarism analysis error:', error);
      alert('Failed to analyze plagiarism');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'destructive';
      case 'medium':
        return 'default';
      case 'low':
        return 'secondary';
      default:
        return 'default';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high':
        return <XCircle className="h-4 w-4" />;
      case 'medium':
        return <AlertCircle className="h-4 w-4" />;
      case 'low':
        return <CheckCircle className="h-4 w-4" />;
      default:
        return <AlertCircle className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header with Enhanced Hero Section */}
      <div 
        className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white overflow-hidden"
        style={{
          minHeight: '400px',
          backgroundImage: `linear-gradient(rgba(37, 99, 235, 0.8), rgba(67, 56, 202, 0.8)), url('/imgs/hero_background_1.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/50 to-purple-800/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center space-y-8">
            {/* Logo and Title */}
            <div className="flex items-center justify-center space-x-4 mb-8">
              <div className="flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30 shadow-xl">
                <BookOpen className="h-9 w-9 text-white" />
              </div>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
                Citation Machine
              </h1>
              <p className="text-2xl md:text-3xl font-light text-blue-100">
                Advanced Academic Tools
              </p>
              <p className="text-lg md:text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
                Professional grammar checking, comprehensive plagiarism detection, 
                and intelligent citation management for academic excellence
              </p>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex items-center justify-center space-x-6 mt-12">
              <Button 
                size="lg" 
                className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30 transition-all duration-300 shadow-xl px-8 py-4 text-lg"
              >
                <FileText className="h-5 w-5 mr-2" />
                Start Writing
              </Button>
              <Button 
                variant="secondary" 
                size="lg" 
                className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 px-8 py-4 text-lg"
              >
                <Settings className="h-5 w-5 mr-2" />
                Configure
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.85), rgba(255,255,255,0.85)), url('/imgs/university_bg_7.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-lg border-b">
                <CardTitle className="flex items-center space-x-3">
                  <div className="relative p-2 bg-blue-100 rounded-lg">
                    <img 
                      src="/imgs/book_content_0.png" 
                      alt="Text Analysis" 
                      className="h-5 w-5 rounded object-cover absolute inset-0 opacity-60"
                    />
                    <FileText className="h-5 w-5 text-blue-600 relative z-10" />
                  </div>
                  <span className="text-gray-900">Text Input & Analysis</span>
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Enter your text directly or upload a document for comprehensive analysis
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Upload Section */}
                <div className="flex items-center space-x-4">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    accept=".txt,.pdf,.doc,.docx"
                    className="hidden"
                  />
                  <Button 
                    variant="outline" 
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isAnalyzing}
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Document
                  </Button>
                  {fileName && (
                    <Badge variant="secondary">
                      <FileText className="h-3 w-3 mr-1" />
                      {fileName}
                    </Badge>
                  )}
                </div>

                {/* Text Area */}
                <Textarea
                  placeholder="Paste or type your text here for analysis..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="min-h-[300px] resize-none"
                  disabled={isAnalyzing}
                />

                {/* Character Count */}
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>Characters: {text.length}</span>
                  <span>Words: {text.split(/\s+/).filter(word => word.length > 0).length}</span>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <Button 
                    onClick={analyzeGrammar}
                    disabled={isAnalyzing || !text.trim()}
                    className="flex-1"
                  >
                    <Search className="h-4 w-4 mr-2" />
                    {isAnalyzing ? 'Analyzing...' : 'Check Grammar'}
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={analyzePlagiarism}
                    disabled={isAnalyzing || !text.trim()}
                    className="flex-1"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    {isAnalyzing ? 'Scanning...' : 'Check Plagiarism'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3 bg-white/50 backdrop-blur-sm border border-gray-200 shadow-md rounded-lg p-1">
                <TabsTrigger value="grammar" className="data-[state=active]:bg-green-100 data-[state=active]:text-green-800 transition-all">
                  <img 
                    src="/imgs/grammar_tools_9.jpg" 
                    alt="" 
                    className="h-4 w-4 mr-2 rounded object-cover" 
                  />
                  Grammar
                </TabsTrigger>
                <TabsTrigger value="plagiarism" className="data-[state=active]:bg-orange-100 data-[state=active]:text-orange-800 transition-all">
                  <img 
                    src="/imgs/plagiarism_check_4.jpg" 
                    alt="" 
                    className="h-4 w-4 mr-2 rounded object-cover" 
                  />
                  Plagiarism
                </TabsTrigger>
                <TabsTrigger value="citations" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-800 transition-all">
                  <img 
                    src="/imgs/citation_tools_4.webp" 
                    alt="" 
                    className="h-4 w-4 mr-2 rounded object-cover" 
                  />
                  Citations
                </TabsTrigger>
              </TabsList>

              {/* Grammar Results */}
              <TabsContent value="grammar">
                <Card 
                  className="shadow-lg border-0 bg-white/80 backdrop-blur-sm"
                  style={{
                    backgroundImage: `linear-gradient(rgba(240, 253, 244, 0.8), rgba(240, 253, 244, 0.8)), url('/imgs/education_section_4.jpg')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                >
                  <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-t-lg border-b">
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center space-x-3">
                        <div className="relative p-2 bg-green-100 rounded-lg">
                          <img 
                            src="/imgs/grammar_tools_9.jpg" 
                            alt="Grammar" 
                            className="h-5 w-5 rounded object-cover absolute inset-0 opacity-80" 
                          />
                          <FileText className="h-5 w-5 text-green-600 relative z-10" />
                        </div>
                        <span>Grammar Analysis</span>
                      </span>
                      {grammarResults && (
                        <Badge variant="outline" className="bg-green-50 border-green-200 text-green-800">
                          {grammarResults.summary.totalIssues} issues found
                        </Badge>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {!grammarResults ? (
                      <div className="text-center py-8 text-gray-500">
                        <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                        <p>No grammar analysis yet</p>
                        <p className="text-sm">Click "Check Grammar" to start</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {/* Summary */}
                        <div className="grid grid-cols-3 gap-4">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-red-600">
                              {grammarResults.summary.severityCounts.high}
                            </div>
                            <div className="text-sm text-gray-500">High Severity</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-yellow-600">
                              {grammarResults.summary.severityCounts.medium}
                            </div>
                            <div className="text-sm text-gray-500">Medium Severity</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-green-600">
                              {grammarResults.summary.severityCounts.low}
                            </div>
                            <div className="text-sm text-gray-500">Low Severity</div>
                          </div>
                        </div>

                        <Separator />

                        {/* Issues */}
                        <div className="space-y-3 max-h-96 overflow-y-auto">
                          {grammarResults.issues.map((issue, index) => (
                            <div key={issue.id} className="border rounded-lg p-3">
                              <div className="flex items-start space-x-2">
                                {getSeverityIcon(issue.severity)}
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-1">
                                    <Badge variant={getSeverityColor(issue.severity) as any}>
                                      {issue.severity}
                                    </Badge>
                                    <Badge variant="outline">{issue.category}</Badge>
                                  </div>
                                  <h4 className="font-medium text-sm">{issue.message}</h4>
                                  <p className="text-sm text-gray-600 mt-1">
                                    "{issue.text}"
                                  </p>
                                  <p className="text-sm text-blue-600 mt-1">
                                    Suggestion: {issue.suggestion}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Plagiarism Results */}
              <TabsContent value="plagiarism">
                <Card 
                  className="shadow-lg border-0 bg-white/80 backdrop-blur-sm"
                  style={{
                    backgroundImage: `linear-gradient(rgba(255, 247, 237, 0.8), rgba(255, 247, 237, 0.8)), url('/imgs/plagiarism_check_0.jpg')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                >
                  <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 rounded-t-lg border-b">
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center space-x-3">
                        <div className="relative p-2 bg-orange-100 rounded-lg">
                          <img 
                            src="/imgs/plagiarism_check_2.png" 
                            alt="Plagiarism" 
                            className="h-5 w-5 rounded object-cover absolute inset-0 opacity-80" 
                          />
                          <Search className="h-5 w-5 text-orange-600 relative z-10" />
                        </div>
                        <span>Plagiarism Analysis</span>
                      </span>
                      {plagiarismResults && (
                        <Badge variant="outline" className={`${
                          plagiarismResults.similarityScore > 25 ? 'bg-red-50 border-red-200 text-red-800' :
                          plagiarismResults.similarityScore > 10 ? 'bg-yellow-50 border-yellow-200 text-yellow-800' : 
                          'bg-green-50 border-green-200 text-green-800'
                        }`}>
                          {plagiarismResults.similarityScore.toFixed(1)}% Similar
                        </Badge>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {!plagiarismResults ? (
                      <div className="text-center py-8 text-gray-500">
                        <Search className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                        <p>No plagiarism scan yet</p>
                        <p className="text-sm">Click "Check Plagiarism" to start</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {/* Similarity Score */}
                        <div className="text-center">
                          <div className="text-3xl font-bold mb-2">
                            {plagiarismResults.similarityScore.toFixed(1)}%
                          </div>
                          <div className="text-sm text-gray-500">Similarity Score</div>
                          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                            <div 
                              className={`h-2 rounded-full ${
                                plagiarismResults.similarityScore > 25 ? 'bg-red-500' :
                                plagiarismResults.similarityScore > 10 ? 'bg-yellow-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${Math.min(plagiarismResults.similarityScore, 100)}%` }}
                            />
                          </div>
                        </div>

                        <Separator />

                        {/* Recommendations */}
                        <Alert>
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription>
                            {plagiarismResults.recommendations[0]?.message}
                          </AlertDescription>
                        </Alert>

                        {/* Findings */}
                        <div className="space-y-3 max-h-96 overflow-y-auto">
                          {plagiarismResults.findings.map((finding) => (
                            <div key={finding.id} className="border rounded-lg p-3">
                              <div className="flex items-start space-x-2">
                                {getSeverityIcon(finding.severity)}
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-1">
                                    <Badge variant={getSeverityColor(finding.severity) as any}>
                                      {finding.severity}
                                    </Badge>
                                    <Badge variant="outline">
                                      {(finding.similarity * 100).toFixed(1)}% match
                                    </Badge>
                                  </div>
                                  <h4 className="font-medium text-sm">{finding.source}</h4>
                                  <p className="text-sm text-gray-600 mt-1">
                                    "{finding.excerpt}"
                                  </p>
                                  <p className="text-sm text-blue-600 mt-1">
                                    Suggestion: {finding.suggestion}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Citation Results */}
              <TabsContent value="citations">
                <Card 
                  className="shadow-lg border-0 bg-white/80 backdrop-blur-sm"
                  style={{
                    backgroundImage: `linear-gradient(rgba(250, 245, 255, 0.8), rgba(250, 245, 255, 0.8)), url('/imgs/citation_tools_5.png')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                >
                  <CardHeader className="bg-gradient-to-r from-purple-50 to-violet-50 rounded-t-lg border-b">
                    <CardTitle className="flex items-center space-x-3">
                      <div className="relative p-2 bg-purple-100 rounded-lg">
                        <img 
                          src="/imgs/citation_tools_8.png" 
                          alt="Citations" 
                          className="h-5 w-5 rounded object-cover absolute inset-0 opacity-80" 
                        />
                        <Quote className="h-5 w-5 text-purple-600 relative z-10" />
                      </div>
                      <span>Citation Manager</span>
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      Create and manage citations in multiple academic formats
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <CitationManager />
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
        
        {/* Enhanced Footer */}
        <div 
          className="mt-16 rounded-2xl overflow-hidden shadow-2xl"
          style={{
            backgroundImage: `linear-gradient(rgba(37, 99, 235, 0.9), rgba(67, 56, 202, 0.9)), url('/imgs/hero_background_6.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="px-8 py-12 text-center text-white">
            <div className="max-w-4xl mx-auto space-y-6">
              <h3 className="text-3xl font-bold">Professional Academic Writing Tools</h3>
              <p className="text-xl text-blue-100">
                Empower your academic writing with advanced grammar checking, 
                comprehensive plagiarism detection, and intelligent citation management.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="flex flex-col items-center space-y-3">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <FileText className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-lg">Grammar Check</h4>
                  <p className="text-blue-100 text-sm">Advanced grammar and style analysis</p>
                </div>
                <div className="flex flex-col items-center space-y-3">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <Search className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-lg">Plagiarism Scan</h4>
                  <p className="text-blue-100 text-sm">Comprehensive originality verification</p>
                </div>
                <div className="flex flex-col items-center space-y-3">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <Quote className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-lg">Citation Tools</h4>
                  <p className="text-blue-100 text-sm">Multiple academic citation formats</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}