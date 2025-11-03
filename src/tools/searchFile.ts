import fs from "fs";

export interface SearchResult {
  lineNumber: number;
  text: string;
}

export interface SearchResponse {
  message: string;
  matches?: SearchResult[];
  error?: string;
}

export async function searchFile(
  keyword: string,
  filePath: string = "./sample.txt"
): Promise<SearchResponse> {
  try {
    const content = fs.readFileSync(filePath, "utf-8");
    const lines = content.split("\n");
    const matches: SearchResult[] = [];

    lines.forEach((line: string, index: number): void => {
      if (line.toLowerCase().includes(keyword.toLowerCase())) {
        matches.push({ lineNumber: index + 1, text: line.trim() });
      }
    });

    if (matches.length === 0) {
      return { message: `No matches found for '${keyword}'.` };
    }

    return {
      message: `Found ${matches.length} match(es) for '${keyword}':`,
      matches
    };
  } catch (err: any) {
    return { error: err.message, message: "Error reading file." };
  }
}
