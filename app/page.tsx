'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Separator } from '@/components/ui/separator'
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
  Quote,
  Zap,
  Sparkles,
  BarChart3,
  Target
} from 'lucide-react'
import { EnhancedCard, FloatingCard } from '@/components/enhanced-card'
import { AnimatedProgress, CircularProgress } from '@/components/animated-progress'
import { ThemeToggle } from '@/components/theme-toggle'
import { CitationManager } from '@/components/citation-manager'
import { toast } from 'sonner'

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
    readabilityScore: number;
    grade: string;
    estimatedReadingTime: string;
  };
  processedAt: string;
}

interface PlagiarismResult {
  success: boolean;
  score: number;
  sources: Array<{
    url: string;
    title: string;
    similarity: number;
    matchedText: string;
  }>;
  summary: {
    originalText: string;
    totalMatches: number;
    highRiskMatches: number;
    mediumRiskMatches: number;
    lowRiskMatches: number;
  };
  processedAt: string;
}

const CitationMachineClone = () => {
  const [activeTab, setActiveTab] = useState('grammar')
  const [inputText, setInputText] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<GrammarAnalysis | null>(null)
  const [plagiarismResult, setPlagiarismResult] = useState<PlagiarismResult | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Hero section animation variants
  const heroVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const text = e.target?.result as string
        setInputText(text)
        toast.success('File uploaded successfully!')
      }
      reader.readAsText(file)
    }
  }

  const analyzeGrammar = async () => {
    if (!inputText.trim()) {
      toast.error('Please enter some text to analyze')
      return
    }

    setIsAnalyzing(true)
    try {
      const response = await fetch('/api/analyze-grammar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText })
      })
      const result = await response.json()
      setAnalysisResult(result)
      toast.success('Grammar analysis completed!')
    } catch (error) {
      toast.error('Failed to analyze grammar. Please try again.')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const checkPlagiarism = async () => {
    if (!inputText.trim()) {
      toast.error('Please enter some text to check')
      return
    }

    setIsAnalyzing(true)
    try {
      const response = await fetch('/api/check-plagiarism', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText })
      })
      const result = await response.json()
      setPlagiarismResult(result)
      toast.success('Plagiarism check completed!')
    } catch (error) {
      toast.error('Failed to check plagiarism. Please try again.')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'destructive'
      case 'medium': return 'secondary'
      case 'low': return 'outline'
      default: return 'outline'
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high': return <XCircle className="h-4 w-4" />
      case 'medium': return <AlertCircle className="h-4 w-4" />
      case 'low': return <CheckCircle className="h-4 w-4" />
      default: return <CheckCircle className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Navigation Header */}
      <motion.header
        className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <motion.div
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          >
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Citation Machine Pro
            </h1>
          </motion.div>
          
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <motion.section
        className="relative py-20 px-4 overflow-hidden"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-hero opacity-10" />
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000" />
        
        <div className="container mx-auto text-center relative z-10">
          <motion.div variants={itemVariants}>
            <Badge variant="outline" className="mb-6 px-4 py-2">
              <Zap className="h-4 w-4 mr-2" />
              AI-Powered Writing Assistant
            </Badge>
          </motion.div>
          
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
            variants={heroVariants}
          >
            Advanced Writing
            <br />
            Enhancement Suite
          </motion.h1>
          
          <motion.p
            className="text-xl text-muted-foreground mb-10 max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Transform your writing with our comprehensive suite of grammar checking, 
            plagiarism detection, and citation formatting tools.
          </motion.p>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            variants={itemVariants}
          >
            <Button
              size="lg"
              className="bg-gradient-primary hover:opacity-90 transition-all duration-300 shadow-glow"
              onClick={() => setActiveTab('grammar')}
            >
              <FileText className="h-5 w-5 mr-2" />
              Start Analyzing
            </Button>
            <Button variant="outline" size="lg">
              <Upload className="h-5 w-5 mr-2" />
              Upload Document
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Main Content */}
      <motion.main
        className="container mx-auto px-4 pb-20"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Feature Cards */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 mb-12"
          variants={itemVariants}
        >
          <FloatingCard className="text-center p-6" delay={0.1}>
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FileText className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Grammar Analysis</h3>
            <p className="text-muted-foreground">
              Advanced AI-powered grammar checking with detailed suggestions
            </p>
          </FloatingCard>
          
          <FloatingCard className="text-center p-6" delay={0.2}>
            <div className="w-16 h-16 bg-gradient-to-br from-secondary to-secondary/80 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Plagiarism Detection</h3>
            <p className="text-muted-foreground">
              Comprehensive plagiarism checking across millions of sources
            </p>
          </FloatingCard>
          
          <FloatingCard className="text-center p-6" delay={0.3}>
            <div className="w-16 h-16 bg-gradient-to-br from-accent to-accent/80 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Quote className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Citation Formatting</h3>
            <p className="text-muted-foreground">
              Professional citation tools for all major academic styles
            </p>
          </FloatingCard>
        </motion.div>

        {/* Analysis Interface */}
        <EnhancedCard className="p-8" delay={0.4}>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 bg-muted/50 p-1">
              <TabsTrigger 
                value="grammar" 
                className="data-[state=active]:bg-primary data-[state=active]:text-white transition-all duration-300"
              >
                <FileText className="h-4 w-4 mr-2" />
                Grammar Check
              </TabsTrigger>
              <TabsTrigger 
                value="plagiarism"
                className="data-[state=active]:bg-secondary data-[state=active]:text-white transition-all duration-300"
              >
                <Search className="h-4 w-4 mr-2" />
                Plagiarism Check
              </TabsTrigger>
              <TabsTrigger 
                value="citations"
                className="data-[state=active]:bg-accent data-[state=active]:text-white transition-all duration-300"
              >
                <Quote className="h-4 w-4 mr-2" />
                Citations
              </TabsTrigger>
            </TabsList>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Input Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Text Input</h3>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Upload
                    </Button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".txt,.doc,.docx"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </div>
                </div>
                
                <Textarea
                  placeholder="Enter or paste your text here for analysis..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="min-h-[300px] resize-none border-2 focus:border-primary/50 transition-colors"
                />
                
                <div className="flex justify-center">
                  <Button
                    onClick={activeTab === 'grammar' ? analyzeGrammar : checkPlagiarism}
                    disabled={isAnalyzing || !inputText.trim()}
                    size="lg"
                    className="bg-gradient-primary hover:opacity-90 transition-all duration-300 shadow-glow"
                  >
                    {isAnalyzing ? (
                      <>
                        <motion.div
                          className="h-4 w-4 mr-2 border-2 border-white border-t-transparent rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Zap className="h-4 w-4 mr-2" />
                        {activeTab === 'grammar' ? 'Analyze Grammar' : 'Check Plagiarism'}
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Results Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Analysis Results</h3>
                
                <AnimatePresence mode="wait">
                  {analysisResult && activeTab === 'grammar' && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      {/* Summary Cards */}
                      <div className="grid grid-cols-2 gap-4">
                        <EnhancedCard className="p-4 text-center">
                          <div className="text-2xl font-bold text-primary mb-1">
                            {analysisResult.summary.totalIssues}
                          </div>
                          <div className="text-sm text-muted-foreground">Total Issues</div>
                        </EnhancedCard>
                        <EnhancedCard className="p-4 text-center">
                          <div className="text-2xl font-bold text-secondary mb-1">
                            {analysisResult.summary.readabilityScore}
                          </div>
                          <div className="text-sm text-muted-foreground">Readability</div>
                        </EnhancedCard>
                      </div>
                      
                      {/* Issues List */}
                      <div className="space-y-3 max-h-64 overflow-y-auto">
                        {analysisResult.issues.map((issue, index) => (
                          <motion.div
                            key={issue.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <Alert className="border-l-4 border-l-primary">
                              <AlertCircle className="h-4 w-4" />
                              <AlertDescription>
                                <div className="space-y-1">
                                  <div className="flex items-center justify-between">
                                    <span className="font-medium">{issue.message}</span>
                                    <Badge variant={getSeverityColor(issue.severity)}>
                                      {issue.severity}
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-muted-foreground">
                                    {issue.suggestion}
                                  </p>
                                </div>
                              </AlertDescription>
                            </Alert>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                  
                  {plagiarismResult && activeTab === 'plagiarism' && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      {/* Plagiarism Score */}
                      <div className="text-center">
                        <CircularProgress
                          value={plagiarismResult.score}
                          size={120}
                          color={plagiarismResult.score > 20 ? 'secondary' : 'primary'}
                        />
                        <p className="mt-2 text-sm text-muted-foreground">
                          Similarity Score
                        </p>
                      </div>
                      
                      {/* Summary Stats */}
                      <div className="grid grid-cols-2 gap-4">
                        <EnhancedCard className="p-4 text-center">
                          <div className="text-2xl font-bold text-destructive mb-1">
                            {plagiarismResult.summary.highRiskMatches}
                          </div>
                          <div className="text-sm text-muted-foreground">High Risk</div>
                        </EnhancedCard>
                        <EnhancedCard className="p-4 text-center">
                          <div className="text-2xl font-bold text-accent mb-1">
                            {plagiarismResult.summary.mediumRiskMatches}
                          </div>
                          <div className="text-sm text-muted-foreground">Medium Risk</div>
                        </EnhancedCard>
                      </div>
                      
                      {/* Sources */}
                      <div className="space-y-3 max-h-64 overflow-y-auto">
                        {plagiarismResult.sources.map((source, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <Alert>
                              <BookOpen className="h-4 w-4" />
                              <AlertDescription>
                                <div className="space-y-2">
                                  <div className="flex items-center justify-between">
                                    <span className="font-medium truncate">{source.title}</span>
                                    <Badge variant="outline">
                                      {source.similarity}% match
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-muted-foreground">
                                    {source.url}
                                  </p>
                                </div>
                              </AlertDescription>
                            </Alert>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                  
                  {activeTab === 'citations' && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <CitationManager />
                    </motion.div>
                  )}
                  
                  {!analysisResult && !plagiarismResult && activeTab !== 'citations' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-12 text-muted-foreground"
                    >
                      <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>Enter text and click analyze to see results</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Tabs>
        </EnhancedCard>
      </motion.main>
      
      {/* Footer */}
      <motion.footer
        className="border-t border-border/50 bg-card/50 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-muted-foreground">
            <p>&copy; 2024 Citation Machine Pro. Powered by advanced AI technology.</p>
          </div>
        </div>
      </motion.footer>
    </div>
  )
}

export default CitationMachineClone