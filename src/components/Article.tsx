import type { Token, Tokens } from "marked";
import type { ReactNode } from "react";
import { CopyLine } from "./CopyLine";

/** Turns the text of a post into React elements. */
export function Article({ tokens }: { tokens?: Token[] }): ReactNode {
  return tokens?.map((token, i) => {
    const inside = <Article tokens={(token as Tokens.Generic).tokens} />;
    switch (token.type) {
      case "heading": return <h2 key={i}>{inside}</h2>;
      case "paragraph": return <p key={i}>{inside}</p>;
      case "strong": return <strong key={i}>{inside}</strong>;
      case "em": return <em key={i}>{inside}</em>;
      case "link": return <a key={i} href={token.href}>{inside}</a>;
      case "blockquote": return <CopyLine key={i} text={token.text} />;
      case "list": {
        const items = (token as Tokens.List).items.map((item, n) => <li key={n}><Article tokens={item.tokens} /></li>);
        return token.ordered ? <ol key={i}>{items}</ol> : <ul key={i}>{items}</ul>;
      }
      case "text": return token.tokens ? <Article key={i} tokens={token.tokens} /> : token.text;
      default: return null;
    }
  });
}
