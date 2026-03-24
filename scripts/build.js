const fs = require('fs');
const path = require('path');

const mdPath = path.join(__dirname, '..', 'quotes.md');
const outPath = path.join(__dirname, '..', 'quotes.json');

try {
  const markdownText = fs.readFileSync(mdPath, 'utf8');
  
  const blocks = markdownText.split('---').map(b => b.trim()).filter(b => b.length > 0);
  const totalQuotes = blocks.length;
  
  const quotes = blocks.map((block, index) => {
    const lines = block.split('\n');
    const quoteLines = [];
    const meta = {};
    const sequence = totalQuotes - index;
    
    lines.forEach(line => {
      line = line.trim();
      if (line.startsWith('>')) {
        quoteLines.push(line.substring(1).trim());
      } else if (line.startsWith('- **')) {
        const match = line.match(/-\s*\*\*([^*]+)\*\*:\s*(.*)/);
        if (match) {
          const key = match[1].trim().toLowerCase();
          const value = match[2].trim();
          meta[key] = value;
        }
      }
    });

    return {
      id: `quote-${index}`,
      sequence,
      content: quoteLines.join('\n'),
      author: meta.author || 'Unknown',
      tags: meta.tags && meta.tags !== 'no-tag' ? meta.tags.split(',').map(t => t.trim()) : [],
      link: meta.link || '',
      comments: meta.comments || ''
    };
  });

  fs.writeFileSync(outPath, JSON.stringify(quotes, null, 2));
  console.log(`✅ Successfully parsed ${quotes.length} quotes to quotes.json`);
} catch (error) {
  console.error('❌ Failed to parse quotes.md:', error.message);
  process.exit(1);
}
