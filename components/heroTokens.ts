/**
 * Tiny, dependency-free tokenizers for the hero code panel.
 *
 * The only hard contract: concatenating every token's text, in order, always
 * reproduces the input line exactly. Tokens are produced from what has been
 * typed so far, so colors stay correct while the line is still growing.
 */

export type TokenKind =
  | "plain"
  | "punct"
  | "tag"
  | "attr"
  | "string"
  | "keyword"
  | "number"
  | "comment"
  | "prop"
  | "value"
  | "selector";

export interface CodeToken {
  text: string;
  kind: TokenKind;
}

export type CodeLang = "HTML" | "CSS" | "TSX";

const PUNCTUATION = new Set("{}()[];,.<>=/+-*:!&|?".split(""));

const KEYWORDS = new Set([
  "export",
  "function",
  "return",
  "const",
  "let",
  "var",
  "import",
  "from",
  "default",
  "new",
  "async",
  "await",
  "if",
  "else",
  "type",
  "interface",
  "extends",
  "implements",
  "class",
  "as",
  "for",
  "while",
  "try",
  "catch",
]);

/** Merge adjacent tokens of the same kind while keeping the text intact. */
function pushToken(tokens: CodeToken[], text: string, kind: TokenKind) {
  if (!text) return;
  const last = tokens[tokens.length - 1];
  if (last && last.kind === kind) {
    last.text += text;
    return;
  }
  tokens.push({ text, kind });
}

/**
 * HTML and TSX share the same scanner: comments, strings, tags, attributes,
 * words (keywords in TSX), numbers and punctuation. Everything unmatched is
 * emitted one character at a time, so no character is ever dropped.
 */
function tokenizeMarkup(line: string, lang: CodeLang): CodeToken[] {
  const tokens: CodeToken[] = [];
  const re =
    /(<!--[\s\S]*?(?:-->|$))|(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?|`(?:[^`\\]|\\.)*`?)|(<\/?[A-Za-z][\w.-]*)|(\/?>)|([A-Za-z_][\w-]*(?=\s*=))|(\d+(?:\.\d+)?)|([A-Za-z_$][\w$-]*)|(\s+)|([\s\S])/g;

  let match: RegExpExecArray | null;
  while ((match = re.exec(line))) {
    const [text, htmlComment, jsComment, str, tagOpen, tagClose, attr, num, word] = match;

    if (htmlComment || jsComment) {
      pushToken(tokens, text, "comment");
    } else if (str) {
      pushToken(tokens, text, "string");
    } else if (tagOpen || tagClose) {
      pushToken(tokens, text, "tag");
    } else if (attr) {
      pushToken(tokens, text, "attr");
    } else if (num) {
      pushToken(tokens, text, "number");
    } else if (word) {
      pushToken(
        tokens,
        text,
        lang !== "HTML" && KEYWORDS.has(word) ? "keyword" : "plain"
      );
    } else if (/^\s+$/.test(text)) {
      pushToken(tokens, text, "plain");
    } else {
      pushToken(tokens, text, PUNCTUATION.has(text) ? "punct" : "plain");
    }
  }

  return tokens;
}

/** Values inside a CSS declaration (colors, lengths, keywords, lists). */
function tokenizeCssValue(segment: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  const re =
    /("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|(#[0-9a-fA-F]{3,8})|(-?\d*\.?\d+(?:px|rem|em|%|s|vh|vw|ch|fr|deg)?)|([A-Za-z_][\w-]*)|([(),/:])|(\s+)|([\s\S])/g;

  let match: RegExpExecArray | null;
  while ((match = re.exec(segment))) {
    const [text, str, hex, num, word] = match;

    if (str) pushToken(tokens, text, "string");
    else if (hex || num) pushToken(tokens, text, "number");
    else if (word) pushToken(tokens, text, "value");
    else if (/^\s+$/.test(text)) pushToken(tokens, text, "plain");
    else if (PUNCTUATION.has(text)) pushToken(tokens, text, "punct");
    else pushToken(tokens, text, "value");
  }

  return tokens;
}

/**
 * CSS is read with a small state machine: outside braces is a selector, after
 * `{` comes a property, after `:` comes a value, and `;` ends the value.
 */
function tokenizeCss(code: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  let i = 0;
  let depth = 0;
  let inValue = false;

  while (i < code.length) {
    const ch = code[i];

    if (ch === "/" && code[i + 1] === "*") {
      const end = code.indexOf("*/", i + 2);
      const stop = end === -1 ? code.length : end + 2;
      pushToken(tokens, code.slice(i, stop), "comment");
      i = stop;
      continue;
    }

    if (ch === "{") {
      pushToken(tokens, ch, "punct");
      depth += 1;
      inValue = false;
      i += 1;
      continue;
    }

    if (ch === "}") {
      pushToken(tokens, ch, "punct");
      depth = Math.max(0, depth - 1);
      inValue = false;
      i += 1;
      continue;
    }

    if (depth === 0) {
      let j = i;
      while (j < code.length && code[j] !== "{" && code[j] !== "}") j += 1;
      const text = code.slice(i, j);
      pushToken(
        tokens,
        text,
        text.trimStart().startsWith("@") ? "keyword" : "selector"
      );
      i = j;
      continue;
    }

    if (ch === " " || ch === "\t" || ch === "\n") {
      let j = i;
      while (
        j < code.length &&
        (code[j] === " " || code[j] === "\t" || code[j] === "\n")
      ) {
        j += 1;
      }
      pushToken(tokens, code.slice(i, j), "plain");
      i = j;
      continue;
    }

    if (!inValue) {
      if (ch === ":") {
        pushToken(tokens, ch, "punct");
        inValue = true;
        i += 1;
        continue;
      }

      let j = i;
      while (j < code.length && /[A-Za-z-]/.test(code[j])) j += 1;

      if (j === i) {
        pushToken(tokens, ch, PUNCTUATION.has(ch) ? "punct" : "plain");
        i += 1;
        continue;
      }

      const word = code.slice(i, j);
      let k = j;
      while (k < code.length && code[k] === " ") k += 1;
      pushToken(tokens, word, code[k] === ":" ? "prop" : "plain");
      i = j;
      continue;
    }

    let j = i;
    while (j < code.length && code[j] !== ";" && code[j] !== "}") j += 1;
    for (const token of tokenizeCssValue(code.slice(i, j))) {
      pushToken(tokens, token.text, token.kind);
    }
    i = j;

    if (code[i] === ";") {
      pushToken(tokens, ";", "punct");
      inValue = false;
      i += 1;
    }
  }

  return tokens;
}

/** Split a token stream into rendered lines without losing a single character. */
function splitLines(tokens: CodeToken[]): CodeToken[][] {
  const lines: CodeToken[][] = [[]];

  for (const token of tokens) {
    const parts = token.text.split("\n");

    parts.forEach((part, index) => {
      if (index > 0) lines.push([]);
      pushToken(lines[lines.length - 1], part, token.kind);
    });
  }

  return lines;
}

export function tokenizeCode(code: string, lang: CodeLang): CodeToken[][] {
  const tokens = lang === "CSS" ? tokenizeCss(code) : tokenizeMarkup(code, lang);
  return splitLines(tokens);
}
