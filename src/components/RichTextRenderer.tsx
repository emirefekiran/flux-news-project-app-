import React from "react";

interface RichTextRendererProps {
  content: string;
  className?: string;
}

// Parse and render rich text with bold, italic, lists, checkboxes
export const RichTextRenderer = ({ content, className = "" }: RichTextRendererProps) => {
  const parseContent = (text: string) => {
    const lines = text.split('\n');
    
    return lines.map((line, lineIndex) => {
      // Check for checkbox items
      if (line.trim().startsWith('- [ ]')) {
        const checkboxContent = line.replace('- [ ]', '').trim();
        return (
          <div key={lineIndex} className="flex items-start gap-2 my-1">
            <input type="checkbox" disabled className="mt-1" />
            <span>{renderInlineFormatting(checkboxContent)}</span>
          </div>
        );
      }
      
      if (line.trim().startsWith('- [x]') || line.trim().startsWith('- [X]')) {
        const checkboxContent = line.replace(/- \[[xX]\]/, '').trim();
        return (
          <div key={lineIndex} className="flex items-start gap-2 my-1">
            <input type="checkbox" checked disabled className="mt-1" />
            <span className="line-through text-muted-foreground">{renderInlineFormatting(checkboxContent)}</span>
          </div>
        );
      }
      
      // Check for list items
      if (line.trim().startsWith('- ')) {
        const listContent = line.replace(/^[\s]*- /, '');
        return (
          <div key={lineIndex} className="flex items-start gap-2 my-1">
            <span className="text-muted-foreground">•</span>
            <span>{renderInlineFormatting(listContent)}</span>
          </div>
        );
      }
      
      // Regular line
      return (
        <p key={lineIndex} className="my-1">
          {renderInlineFormatting(line) || <br />}
        </p>
      );
    });
  };
  
  const renderInlineFormatting = (text: string): React.ReactNode => {
    if (!text) return null;
    
    const parts: React.ReactNode[] = [];
    let currentIndex = 0;
    
    // Match bold (**text**) and italic (*text*) patterns
    // Bold: **text** or __text__
    // Italic: *text* or _text_
    const regex = /(\*\*(.+?)\*\*)|(\*(.+?)\*)/g;
    let match;
    
    while ((match = regex.exec(text)) !== null) {
      // Add text before the match
      if (match.index > currentIndex) {
        parts.push(text.slice(currentIndex, match.index));
      }
      
      if (match[1]) {
        // Bold match
        parts.push(
          <strong key={match.index} className="font-bold">
            {match[2]}
          </strong>
        );
      } else if (match[3]) {
        // Italic match
        parts.push(
          <em key={match.index} className="italic">
            {match[4]}
          </em>
        );
      }
      
      currentIndex = match.index + match[0].length;
    }
    
    // Add remaining text
    if (currentIndex < text.length) {
      parts.push(text.slice(currentIndex));
    }
    
    return parts.length > 0 ? parts : text;
  };
  
  return (
    <div className={`whitespace-pre-wrap break-words ${className}`}>
      {parseContent(content)}
    </div>
  );
};