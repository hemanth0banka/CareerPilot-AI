import fs from "fs";
import path from "path";
import pdfParse from "pdf-parse";
import mammoth from "mammoth";

export class ResumeParserService {
  async extractText(filePath: string): Promise<string> {
    const ext = path.extname(filePath).toLowerCase();

    if (ext === ".pdf") {
      const buffer = fs.readFileSync(filePath);

      const data = await pdfParse(buffer);

      return data.text;
    }

    if (ext === ".docx") {
      const result = await mammoth.extractRawText({
        path: filePath,
      });

      return result.value;
    }

    throw new Error("Unsupported file type.");
  }
}