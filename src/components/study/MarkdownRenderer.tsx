import { Card, CardContent } from "@/components/ui/card";

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  // Simple markdown parser for basic formatting
  const parseMarkdown = (text: string) => {
    let html = text;

    // Headers
    html = html.replace(/^## (.+)$/gm, '<h2 class="text-2xl font-bold mt-6 mb-3 text-primary">$1</h2>');
    html = html.replace(/^### (.+)$/gm, '<h3 class="text-xl font-bold mt-4 mb-2">$1</h3>');
    html = html.replace(/^#### (.+)$/gm, '<h4 class="text-lg font-bold mt-3 mb-2">$1</h4>');

    // Bold
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold">$1</strong>');

    // Italic
    html = html.replace(/\*(.+?)\*/g, '<em class="italic">$1</em>');

    // Lists
    html = html.replace(/^- (.+)$/gm, '<li class="ml-4 list-disc my-1">$1</li>');
    html = html.replace(/^\d+\. (.+)$/gm, '<li class="ml-4 list-decimal my-1">$1</li>');

    // Code blocks
    html = html.replace(/```([^`]+)```/g, '<pre class="bg-muted p-3 rounded-lg my-3 overflow-x-auto"><code>$1</code></pre>');

    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code class="bg-muted px-1.5 py-0.5 rounded text-sm">$1</code>');

    // Tables - improved parsing
    const lines = html.split('\n');
    let inTable = false;
    let tableHtml = '';
    let currentTable: string[] = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      
      // Check if table row
      if (line.startsWith('|') && line.endsWith('|')) {
        if (!inTable) {
          inTable = true;
          tableHtml = '<table class="w-full my-4 border-collapse border border-border">\n';
        }
        
        const cells = line.split('|').filter(c => c.trim());
        
        // Skip separator row (contains ---)
        if (cells.some(c => c.includes('---'))) {
          continue;
        }
        
        const cellHtml = cells.map(c => `<td class="border border-border px-3 py-2 text-sm">${c.trim()}</td>`).join('');
        tableHtml += `<tr>${cellHtml}</tr>\n`;
      } else {
        if (inTable) {
          tableHtml += '</table>';
          html = html.replace(/<table[\s\S]*?<\/table>/g, tableHtml);
          inTable = false;
          tableHtml = '';
        }
      }
    }
    
    if (inTable) {
      tableHtml += '</table>';
      html = html.replace(/<table[\s\S]*?<\/table>/g, tableHtml);
    }

    // Wrap consecutive list items
    html = html.replace(/(<li[^>]*>.*<\/li>\n?)+/g, '<ul class="my-3 space-y-1">$&</ul>');

    // Paragraphs (lines that aren't special)
    html = html.split('\n').map(line => {
      if (line.trim() === '') return '<br/>';
      if (line.match(/^<h|<ul|<li|<pre|<tr|<td|<table/)) return line;
      if (line.match(/^\|/)) return line; // Table row
      if (line.match(/^- /)) return line; // List item
      return `<p class="my-2">${line}</p>`;
    }).join('\n');

    return html;
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div
          className="prose prose-sm max-w-none dark:prose-invert"
          dangerouslySetInnerHTML={{ __html: parseMarkdown(content) }}
        />
      </CardContent>
    </Card>
  );
}
