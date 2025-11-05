import { NextRequest, NextResponse } from 'next/server';
import { citationStyles } from '../../../../lib/data/citation-formats.json';

export async function POST(request: NextRequest) {
  try {
    const { sourceType, citationStyle, sourceData } = await request.json();

    if (!sourceType || !citationStyle || !sourceData) {
      return NextResponse.json(
        { error: 'sourceType, citationStyle, and sourceData are required' },
        { status: 400 }
      );
    }

    const style = citationStyles[citationStyle];
    const format = citationStyles[citationStyle];

    if (!style) {
      return NextResponse.json(
        { error: `Citation style '${citationStyle}' not supported` },
        { status: 400 }
      );
    }

    // Generate citation based on source type and style
    let citation = '';
    
    switch (sourceType) {
      case 'book':
        citation = generateBookCitation(sourceData, citationStyle);
        break;
      case 'journal':
        citation = generateJournalCitation(sourceData, citationStyle);
        break;
      case 'website':
        citation = generateWebsiteCitation(sourceData, citationStyle);
        break;
      case 'newspaper':
        citation = generateNewspaperCitation(sourceData, citationStyle);
        break;
      case 'magazine':
        citation = generateMagazineCitation(sourceData, citationStyle);
        break;
      case 'video':
        citation = generateVideoCitation(sourceData, citationStyle);
        break;
      case 'podcast':
        citation = generatePodcastCitation(sourceData, citationStyle);
        break;
      case 'blog':
        citation = generateBlogCitation(sourceData, citationStyle);
        break;
      case 'interview':
        citation = generateInterviewCitation(sourceData, citationStyle);
        break;
      case 'dataset':
        citation = generateDatasetCitation(sourceData, citationStyle);
        break;
      default:
        citation = 'Source type not supported';
    }

    return NextResponse.json({
      success: true,
      citation,
      style: style.name,
      sourceType,
      generatedAt: new Date().toISOString(),
      preview: {
        formatted: citation,
        unformatted: citation.replace(/\([^)]*\)/g, '').replace(/"/g, ''),
        citationStyle: citationStyle,
        sourceType: sourceType
      }
    });

  } catch (error) {
    console.error('Citation generation error:', error);
    return NextResponse.json(
      { error: 'Internal server error during citation generation' },
      { status: 500 }
    );
  }
}

function generateBookCitation(data: any, style: string): string {
  const { authors, title, publisher, year, edition, isbn } = data;
  
  switch (style) {
    case 'apa':
      return `${authors}. (${year}). ${title}${edition ? ` (${edition} ed.)` : ''}. ${publisher}.`;
    case 'mla':
      return `${authors}. ${title}. ${publisher}, ${year}.`;
    case 'chicago':
      return `${authors}. ${title}. ${publisher}, ${year}.`;
    case 'harvard':
      return `${authors}, ${year}. ${title}. ${publisher}.`;
    case 'ieee':
      return `${authors}, "${title}," ${publisher}, ${year}.`;
    case 'isbn':
      return `ISBN: ${isbn || 'Not provided'}`;
    default:
      return `${authors}. ${title}. ${publisher}, ${year}.`;
  }
}

function generateJournalCitation(data: any, style: string): string {
  const { authors, title, journal, volume, issue, pages, year } = data;
  
  switch (style) {
    case 'apa':
      return `${authors}. (${year}). ${title}. ${journal}, ${volume}(${issue}), ${pages}.`;
    case 'mla':
      return `${authors}. "${title}." ${journal}, vol. ${volume}, no. ${issue}, ${year}, pp. ${pages}.`;
    case 'chicago':
      return `${authors}. "${title}." ${journal} ${volume}, no. ${issue} (${year}): ${pages}.`;
    case 'harvard':
      return `${authors}, ${year}. '${title}'. ${journal}, ${volume}(${issue}), pp. ${pages}.`;
    case 'ieee':
      return `${authors}, "${title}," ${journal}, vol. ${volume}, no. ${issue}, pp. ${pages}, ${year}.`;
    default:
      return `${authors}. "${title}." ${journal} ${volume}(${issue}) (${year}): ${pages}.`;
  }
}

function generateWebsiteCitation(data: any, style: string): string {
  const { authors, title, website, url, accessDate } = data;
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  switch (style) {
    case 'apa':
      return `${authors}. (${new Date().getFullYear()}). ${title}. ${website}. ${url}`;
    case 'mla':
      return `${authors}. "${title}." ${website}, ${currentDate}, ${url}.`;
    case 'chicago':
      return `${authors}. "${title}." ${website}. Accessed ${currentDate}. ${url}.`;
    case 'harvard':
      return `${authors}, ${new Date().getFullYear()}. ${title}. Available at: ${url} (Accessed: ${currentDate}).`;
    case 'ieee':
      return `${authors}, "${title}," ${website}, ${new Date().getFullYear()}. [Online]. Available: ${url}.`;
    case 'isbn':
      return `Website: ${title} - ${website}`;
    default:
      return `${authors}. "${title}." ${website}. Retrieved ${currentDate} from ${url}`;
  }
}

function generateNewspaperCitation(data: any, style: string): string {
  const { authors, title, newspaper, date, pages } = data;
  
  switch (style) {
    case 'apa':
      return `${authors}. (${date}). ${title}. ${newspaper}, pp. ${pages}.`;
    case 'mla':
      return `${authors}. "${title}." ${newspaper}, ${date}, pp. ${pages}.`;
    case 'chicago':
      return `${authors}. "${title}." ${newspaper}, ${date}.`;
    case 'harvard':
      return `${authors}, ${date}. '${title}'. ${newspaper}, pp. ${pages}.`;
    case 'ieee':
      return `${authors}, "${title}," ${newspaper}, ${date}, pp. ${pages}.`;
    default:
      return `${authors}. "${title}." ${newspaper}, ${date}, p. ${pages}.`;
  }
}

function generateMagazineCitation(data: any, style: string): string {
  const { authors, title, magazine, date, volume, issue, pages } = data;
  
  switch (style) {
    case 'apa':
      return `${authors}. (${date}). ${title}. ${magazine}, ${volume}(${issue}), ${pages}.`;
    case 'mla':
      return `${authors}. "${title}." ${magazine}, ${date}, pp. ${pages}.`;
    case 'chicago':
      return `${authors}. "${title}." ${magazine}, ${date}.`;
    case 'harvard':
      return `${authors}, ${date}. '${title}'. ${magazine}, ${volume}(${issue}), pp. ${pages}.`;
    case 'ieee':
      return `${authors}, "${title}," ${magazine}, vol. ${volume}, no. ${issue}, pp. ${pages}, ${date}.`;
    default:
      return `${authors}. "${title}." ${magazine} ${date}: ${pages}.`;
  }
}

function generateVideoCitation(data: any, style: string): string {
  const { creators, title, platform, url, date } = data;
  
  switch (style) {
    case 'apa':
      return `${creators}. (${date}). ${title} [Video]. ${platform}. ${url}`;
    case 'mla':
      return `${creators}. "${title}." Video. ${platform}, ${date}.`;
    case 'chicago':
      return `${creators}. "${title}." Video. ${platform}, ${date}.`;
    case 'harvard':
      return `${creators}, ${date}. ${title} [Video]. ${platform}.`;
    case 'ieee':
      return `${creators}, "${title}," Video, ${platform}, ${date}.`;
    default:
      return `${creators}. "${title}." [Video]. ${platform}, ${date}.`;
  }
}

function generatePodcastCitation(data: any, style: string): string {
  const { hosts, title, podcast, episode, date, url } = data;
  
  switch (style) {
    case 'apa':
      return `${hosts}. (${date}). ${title} [Audio podcast episode]. In ${podcast}. ${url}`;
    case 'mla':
      return `${hosts}. "${title}." Podcast audio, ${date}. In ${podcast}.`;
    case 'chicago':
      return `${hosts}. "${title}." Audio podcast. ${podcast}, ${date}.`;
    case 'harvard':
      return `${hosts}, ${date}. '${title}' [Audio podcast episode]. In ${podcast}.`;
    case 'ieee':
      return `${hosts}, "${title}," Audio podcast, ${podcast}, ${date}.`;
    default:
      return `${hosts}. "${title}." [Podcast]. ${podcast}, ${date}.`;
  }
}

function generateBlogCitation(data: any, style: string): string {
  const { authors, title, blog, url, date, accessDate } = data;
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  switch (style) {
    case 'apa':
      return `${authors}. (${date}). ${title} [Web log post]. ${blog}. ${url}`;
    case 'mla':
      return `${authors}. "${title}." Web log post. ${blog}, ${date}, ${url}.`;
    case 'chicago':
      return `${authors}. "${title}." ${blog}, ${date}. ${url}.`;
    case 'harvard':
      return `${authors}, ${date}. '${title}' [Web log post]. ${blog}. Available at: ${url} (Accessed: ${currentDate}).`;
    case 'ieee':
      return `${authors}, "${title}," Web log post, ${blog}, ${date}. [Online]. Available: ${url}.`;
    default:
      return `${authors}. "${title}." [Web log post]. ${blog}, ${date}. ${url}`;
  }
}

function generateInterviewCitation(data: any, style: string): string {
  const { interviewee, interviewer, title, date, location } = data;
  
  switch (style) {
    case 'apa':
      return `${interviewee}. (${date}). [Personal interview].`;
    case 'mla':
      return `${interviewee}. Personal interview. ${date}.`;
    case 'chicago':
      return `${interviewee}. Personal interview. ${date}.`;
    case 'harvard':
      return `${interviewee}, personal communication, ${date}.`;
    case 'ieee':
      return `${interviewee}, personal communication, ${date}.`;
    default:
      return `${interviewee}. Personal interview. ${date}.`;
  }
}

function generateDatasetCitation(data: any, style: string): string {
  const { authors, title, repository, version, url, date } = data;
  
  switch (style) {
    case 'apa':
      return `${authors}. (${date}). ${title} (Version ${version}) [Data set]. ${repository}. ${url}`;
    case 'mla':
      return `${authors}. ${title}. Data set. ${repository}, ${date}.`;
    case 'chicago':
      return `${authors}. ${title}. ${repository}, ${date}.`;
    case 'harvard':
      return `${authors}, ${date}. ${title} [Data set]. ${repository}.`;
    case 'ieee':
      return `${authors}, "${title}," Data set, ${repository}, ${date}.`;
    default:
      return `${authors}. ${title} [Data set]. ${repository}, ${date}.`;
  }
}