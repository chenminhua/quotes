let state = {
  quotes: [],
  filteredQuotes: [],
  tags: {},
  activeTag: 'All',
  searchQuery: ''
};

// DOM Elements
const searchInput = document.getElementById('searchInput');
const tagsList = document.getElementById('tagsList');
const quotesContainer = document.getElementById('quotesContainer');

async function init() {
  try {
    const response = await fetch('quotes.json');
    const rawQuotes = await response.json();
    
    // Process quotes
    state.quotes = rawQuotes.map((q, index) => {
      let tags = q.tags;
      if (!Array.isArray(tags) || tags.length === 0) {
        tags = ['no-tag'];
      }

      const parsedSequence = Number(q.sequence);
      const sequence = Number.isFinite(parsedSequence) ? parsedSequence : rawQuotes.length - index;

      return {
        ...q,
        id: q.id || `quote-${index}`,
        sequence,
        tags
      };
    });
    
    // Higher sequence means closer to the top of the source file, so newer.
    state.quotes.sort((a, b) => b.sequence - a.sequence);
    
    // Initial filtered state is all quotes
    state.filteredQuotes = [...state.quotes];

    // Extract tags
    extractTags();
    
    // Render UI
    renderTags();
    renderQuotes();

    // Event Listeners
    setupEventListeners();
  } catch (error) {
    console.error('Failed to load quotes:', error);
    quotesContainer.innerHTML = '<p style="color: red; text-align: center;">Failed to load quotes.</p>';
  }
}

function extractTags() {
  const tagCounts = {};
  state.quotes.forEach(q => {
    q.tags.forEach(tag => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });
  });
  state.tags = tagCounts;
}

function filterQuotes() {
  const query = state.searchQuery.toLowerCase().trim();
  
  state.filteredQuotes = state.quotes.filter(q => {
    // Check tag match
    const tagMatch = state.activeTag === 'All' || q.tags.includes(state.activeTag);
    if (!tagMatch) return false;
    
    // Check search match
    if (!query) return true;
    
    const contentMatch = (q.content || '').toLowerCase().includes(query);
    const authorMatch = (q.author || '').toLowerCase().includes(query);
    const commentsMatch = (q.comments || '').toLowerCase().includes(query);
    const linkMatch = (q.link || '').toLowerCase().includes(query);
    
    return contentMatch || authorMatch || commentsMatch || linkMatch;
  });
  
  renderQuotes();
}

function setupEventListeners() {
  searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    filterQuotes();
  });
}

function handleTagClick(tag) {
  state.activeTag = tag;
  renderTags(); // Re-render to update active state
  filterQuotes();
}

function renderTags() {
  const allCount = state.quotes.length;
  let html = `
    <li>
      <button class="tag-btn ${state.activeTag === 'All' ? 'active' : ''}" onclick="handleTagClick('All')">
        All Quotes
        <span class="count">${allCount}</span>
      </button>
    </li>
  `;

  // Sort tags alphabetically
  const sortedTags = Object.keys(state.tags).sort((a, b) => a.localeCompare(b));

  sortedTags.forEach(tag => {
    html += `
      <li>
        <button class="tag-btn ${state.activeTag === tag ? 'active' : ''}" onclick="handleTagClick('${tag}')">
          ${tag}
          <span class="count">${state.tags[tag]}</span>
        </button>
      </li>
    `;
  });

  tagsList.innerHTML = html;
}

function renderQuotes() {
  if (state.filteredQuotes.length === 0) {
    quotesContainer.innerHTML = '<p style="text-align: center; color: var(--muted-text);">No quotes found matching your criteria.</p>';
    return;
  }

  let html = '';
  state.filteredQuotes.forEach(q => {
    const hasLink = !!q.link;
    const formattedContent = q.content.replace(/\n/g, '<br>');
    const contentHtml = hasLink 
      ? `<a href="${q.link}" target="_blank" rel="noopener noreferrer" class="quote-content has-link">${formattedContent}</a>`
      : `<div class="quote-content">${formattedContent}</div>`;

    const commentsHtml = q.comments 
      ? `<div class="quote-comments">${q.comments}</div>`
      : '';
      
    const tagsHtml = q.tags.map(tag => `<span class="quote-tag">${tag}</span>`).join('');
    

    html += `
      <article class="quote-card">
        ${contentHtml}
        <div class="quote-meta">
          <span class="quote-author">— ${q.author || 'Unknown'}</span>
        </div>
        ${commentsHtml}
        <div class="quote-tags">
          ${tagsHtml}
        </div>
      </article>
    `;
  });

  quotesContainer.innerHTML = html;
}

// Start app
init();
