import fs from "fs";
import path from "path";
import puppeteer from "puppeteer";
import MarkdownIt from "markdown-it";
import {
    Document,
    Packer,
    Paragraph
} from "docx";

const md = new MarkdownIt();

export async function exportResume(
    markdown: string,
    fileName: string
) {
    const folder = path.join(
        process.cwd(),
        "generated-resumes"
    );

    if (!fs.existsSync(folder)) {
        fs.mkdirSync(folder);
    }

    const html = md.render(markdown);

    const pdfPath = path.join(
        folder,
        `${fileName}.pdf`
    );

    const browser = await puppeteer.launch({
        headless: true,
    });

    const page = await browser.newPage();

    await page.setContent(`
        <html>
        <head>
            <style>
                body{
                    font-family: Arial;
                    padding:40px;
                    line-height:1.5;
                }
                h1,h2,h3{
                    color:#222;
                }
                ul{
                    padding-left:20px;
                }
            </style>
        </head>
        <body>
            ${html}
        </body>
        </html>
    `);

    await page.pdf({
        path: pdfPath,
        format: "A4",
        printBackground: true,
    });

    await browser.close();

    const doc = new Document({
        sections: [
            {
                children: markdown
                    .split("\n")
                    .map(
                        line => new Paragraph(line)
                    ),
            },
        ],
    });

    const buffer = await Packer.toBuffer(doc);

    const docxPath = path.join(
        folder,
        `${fileName}.docx`
    );

    fs.writeFileSync(docxPath, buffer);

    return {
        pdfPath,
        docxPath,
    };
}