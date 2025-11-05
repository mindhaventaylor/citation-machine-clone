'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  BookOpen, 
  Plus, 
  Trash2, 
  Copy, 
  Download,
  QrCode
} from 'lucide-react';

interface Citation {
  id: string;
  sourceType: string;
  citationStyle: string;
  sourceData: {
    authors?: string;
    title?: string;
    publisher?: string;
    year?: string;
    edition?: string;
    isbn?: string;
    journal?: string;
    volume?: string;
    issue?: string;
    pages?: string;
    website?: string;
    url?: string;
    date?: string;
  };
}

const citationFormats = [
  { value: 'apa', label: 'APA (7th Edition)' },
  { value: 'mla', label: 'MLA (8th Edition)' },
  { value: 'chicago', label: 'Chicago (17th Edition)' },
  { value: 'harvard', label: 'Harvard Referencing' },
  { value: 'ieee', label: 'IEEE' },
  { value: 'isbn', label: 'ISBN Barcode' },
];

const sourceTypes = [
  { value: 'book', label: 'Book' },
  { value: 'journal', label: 'Journal Article' },
  { value: 'website', label: 'Website' },
  { value: 'newspaper', label: 'Newspaper' },
  { value: 'magazine', label: 'Magazine' },
  { value: 'video', label: 'Video' },
  { value: 'podcast', label: 'Podcast' },
  { value: 'blog', label: 'Blog Post' },
  { value: 'interview', label: 'Interview' },
  { value: 'dataset', label: 'Dataset' },
];

export function CitationManager() {
  const [citations, setCitations] = useState<Citation[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedCitation, setSelectedCitation] = useState<Citation | null>(null);
  const [generatedCitation, setGeneratedCitation] = useState<string>('');

  const [newCitation, setNewCitation] = useState<Partial<Citation>>({
    sourceType: 'book',
    citationStyle: 'apa',
    sourceData: {}
  });

  const addCitation = () => {
    const citation: Citation = {
      id: Date.now().toString(),
      sourceType: newCitation.sourceType || 'book',
      citationStyle: newCitation.citationStyle || 'apa',
      sourceData: newCitation.sourceData || {}
    };

    setCitations([...citations, citation]);
    setNewCitation({
      sourceType: 'book',
      citationStyle: 'apa',
      sourceData: {}
    });
  };

  const removeCitation = (id: string) => {
    setCitations(citations.filter(c => c.id !== id));
  };

  const generateCitation = async (citation: Citation) => {
    setIsGenerating(true);
    setSelectedCitation(citation);

    try {
      const response = await fetch('/api/citation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sourceType: citation.sourceType,
          citationStyle: citation.citationStyle,
          sourceData: citation.sourceData
        }),
      });

      if (response.ok) {
        const result = await response.json();
        setGeneratedCitation(result.citation);
      } else {
        const error = await response.json();
        alert(`Generation failed: ${error.error}`);
      }
    } catch (error) {
      console.error('Citation generation error:', error);
      alert('Failed to generate citation');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCitation);
    alert('Citation copied to clipboard!');
  };

  const downloadCitations = () => {
    const content = citations.map(c => `# ${c.sourceData.title || 'Untitled'}\n${c.sourceData.authors || 'Unknown Author'} (${c.sourceData.year || 'No Date'})`).join('\n\n');
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'citations.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderSourceFields = () => {
    const { sourceType } = newCitation;

    switch (sourceType) {
      case 'book':
        return (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="authors">Authors</Label>
              <Input
                id="authors"
                placeholder="Smith, J. A."
                value={newCitation.sourceData?.authors || ''}
                onChange={(e) => setNewCitation({
                  ...newCitation,
                  sourceData: { ...newCitation.sourceData, authors: e.target.value }
                })}
              />
            </div>
            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="Book Title"
                value={newCitation.sourceData?.title || ''}
                onChange={(e) => setNewCitation({
                  ...newCitation,
                  sourceData: { ...newCitation.sourceData, title: e.target.value }
                })}
              />
            </div>
            <div>
              <Label htmlFor="publisher">Publisher</Label>
              <Input
                id="publisher"
                placeholder="Academic Press"
                value={newCitation.sourceData?.publisher || ''}
                onChange={(e) => setNewCitation({
                  ...newCitation,
                  sourceData: { ...newCitation.sourceData, publisher: e.target.value }
                })}
              />
            </div>
            <div>
              <Label htmlFor="year">Year</Label>
              <Input
                id="year"
                placeholder="2023"
                value={newCitation.sourceData?.year || ''}
                onChange={(e) => setNewCitation({
                  ...newCitation,
                  sourceData: { ...newCitation.sourceData, year: e.target.value }
                })}
              />
            </div>
            {newCitation.citationStyle === 'isbn' && (
              <div className="col-span-2">
                <Label htmlFor="isbn">ISBN</Label>
                <Input
                  id="isbn"
                  placeholder="978-0-12-345678-9"
                  value={newCitation.sourceData?.isbn || ''}
                  onChange={(e) => setNewCitation({
                    ...newCitation,
                    sourceData: { ...newCitation.sourceData, isbn: e.target.value }
                  })}
                />
              </div>
            )}
          </div>
        );

      case 'journal':
        return (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="authors">Authors</Label>
              <Input
                id="authors"
                placeholder="Smith, J. A."
                value={newCitation.sourceData?.authors || ''}
                onChange={(e) => setNewCitation({
                  ...newCitation,
                  sourceData: { ...newCitation.sourceData, authors: e.target.value }
                })}
              />
            </div>
            <div>
              <Label htmlFor="title">Article Title</Label>
              <Input
                id="title"
                placeholder="Research Article Title"
                value={newCitation.sourceData?.title || ''}
                onChange={(e) => setNewCitation({
                  ...newCitation,
                  sourceData: { ...newCitation.sourceData, title: e.target.value }
                })}
              />
            </div>
            <div>
              <Label htmlFor="journal">Journal Name</Label>
              <Input
                id="journal"
                placeholder="Journal of Studies"
                value={newCitation.sourceData?.journal || ''}
                onChange={(e) => setNewCitation({
                  ...newCitation,
                  sourceData: { ...newCitation.sourceData, journal: e.target.value }
                })}
              />
            </div>
            <div>
              <Label htmlFor="year">Year</Label>
              <Input
                id="year"
                placeholder="2023"
                value={newCitation.sourceData?.year || ''}
                onChange={(e) => setNewCitation({
                  ...newCitation,
                  sourceData: { ...newCitation.sourceData, year: e.target.value }
                })}
              />
            </div>
            <div>
              <Label htmlFor="volume">Volume</Label>
              <Input
                id="volume"
                placeholder="15"
                value={newCitation.sourceData?.volume || ''}
                onChange={(e) => setNewCitation({
                  ...newCitation,
                  sourceData: { ...newCitation.sourceData, volume: e.target.value }
                })}
              />
            </div>
            <div>
              <Label htmlFor="issue">Issue</Label>
              <Input
                id="issue"
                placeholder="3"
                value={newCitation.sourceData?.issue || ''}
                onChange={(e) => setNewCitation({
                  ...newCitation,
                  sourceData: { ...newCitation.sourceData, issue: e.target.value }
                })}
              />
            </div>
            <div className="col-span-2">
              <Label htmlFor="pages">Pages</Label>
              <Input
                id="pages"
                placeholder="123-145"
                value={newCitation.sourceData?.pages || ''}
                onChange={(e) => setNewCitation({
                  ...newCitation,
                  sourceData: { ...newCitation.sourceData, pages: e.target.value }
                })}
              />
            </div>
          </div>
        );

      case 'website':
        return (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="authors">Author(s) or Organization</Label>
              <Input
                id="authors"
                placeholder="World Health Organization"
                value={newCitation.sourceData?.authors || ''}
                onChange={(e) => setNewCitation({
                  ...newCitation,
                  sourceData: { ...newCitation.sourceData, authors: e.target.value }
                })}
              />
            </div>
            <div>
              <Label htmlFor="title">Page Title</Label>
              <Input
                id="title"
                placeholder="Health Guidelines"
                value={newCitation.sourceData?.title || ''}
                onChange={(e) => setNewCitation({
                  ...newCitation,
                  sourceData: { ...newCitation.sourceData, title: e.target.value }
                })}
              />
            </div>
            <div>
              <Label htmlFor="website">Website Name</Label>
              <Input
                id="website"
                placeholder="WHO Official Website"
                value={newCitation.sourceData?.website || ''}
                onChange={(e) => setNewCitation({
                  ...newCitation,
                  sourceData: { ...newCitation.sourceData, website: e.target.value }
                })}
              />
            </div>
            <div>
              <Label htmlFor="url">URL</Label>
              <Input
                id="url"
                placeholder="https://www.who.int/health-guidelines"
                value={newCitation.sourceData?.url || ''}
                onChange={(e) => setNewCitation({
                  ...newCitation,
                  sourceData: { ...newCitation.sourceData, url: e.target.value }
                })}
              />
            </div>
          </div>
        );

      default:
        return (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="authors">Author(s)</Label>
              <Input
                id="authors"
                placeholder="Smith, J. A."
                value={newCitation.sourceData?.authors || ''}
                onChange={(e) => setNewCitation({
                  ...newCitation,
                  sourceData: { ...newCitation.sourceData, authors: e.target.value }
                })}
              />
            </div>
            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="Title"
                value={newCitation.sourceData?.title || ''}
                onChange={(e) => setNewCitation({
                  ...newCitation,
                  sourceData: { ...newCitation.sourceData, title: e.target.value }
                })}
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Add New Citation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Plus className="h-5 w-5" />
            <span>Add New Citation</span>
          </CardTitle>
          <CardDescription>
            Create citations in multiple academic formats
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="sourceType">Source Type</Label>
              <Select
                value={newCitation.sourceType}
                onValueChange={(value) => setNewCitation({
                  ...newCitation,
                  sourceType: value
                })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select source type" />
                </SelectTrigger>
                <SelectContent>
                  {sourceTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="citationStyle">Citation Style</Label>
              <Select
                value={newCitation.citationStyle}
                onValueChange={(value) => setNewCitation({
                  ...newCitation,
                  citationStyle: value
                })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select citation style" />
                </SelectTrigger>
                <SelectContent>
                  {citationFormats.map((format) => (
                    <SelectItem key={format.value} value={format.value}>
                      {format.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator />

          {renderSourceFields()}

          <Button onClick={addCitation} className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Add Citation
          </Button>
        </CardContent>
      </Card>

      {/* Citation List */}
      {citations.length > 0 && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Generated Citations ({citations.length})</CardTitle>
              <CardDescription>Manage your citations</CardDescription>
            </div>
            <Button variant="outline" onClick={downloadCitations}>
              <Download className="h-4 w-4 mr-2" />
              Export All
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {citations.map((citation) => (
              <div key={citation.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <Badge variant="secondary">{citation.sourceType}</Badge>
                      <Badge variant="outline">{citation.citationStyle.toUpperCase()}</Badge>
                    </div>
                    <h4 className="font-medium">
                      {citation.sourceData.title || 'Untitled'}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {citation.sourceData.authors || 'Unknown Author'}
                      {citation.sourceData.year && ` (${citation.sourceData.year})`}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      onClick={() => generateCitation(citation)}
                      disabled={isGenerating}
                    >
                      {isGenerating && selectedCitation?.id === citation.id ? 'Generating...' : 'Generate'}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => removeCitation(citation.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Generated Citation Display */}
      {generatedCitation && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5" />
                <span>Generated Citation</span>
              </span>
              <div className="flex space-x-2">
                <Button size="sm" variant="outline" onClick={copyToClipboard}>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
                {selectedCitation?.citationStyle === 'isbn' && (
                  <Button size="sm" variant="outline">
                    <QrCode className="h-4 w-4 mr-2" />
                    View Barcode
                  </Button>
                )}
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 border rounded-lg p-4">
              <p className="text-sm font-mono">{generatedCitation}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}