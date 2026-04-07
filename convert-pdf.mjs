import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { createCanvas } from 'canvas';

async function convertPdf() {
    const pdfPath = process.argv[2];
    const outDir = process.argv[3];

    mkdirSync(outDir, { recursive: true });

    const data = new Uint8Array(readFileSync(pdfPath));
    const doc = await getDocument({ data, verbosity: 0 }).promise;
    const numPages = doc.numPages;
    console.log(`PDF has ${numPages} pages`);

    for (let i = 1; i <= numPages; i++) {
        const page = await doc.getPage(i);
        // Scale 2.0 to get high-quality images
        const viewport = page.getViewport({ scale: 2.0 });
        const canvas = createCanvas(viewport.width, viewport.height);
        const ctx = canvas.getContext('2d');

        await page.render({
            canvasContext: ctx,
            viewport: viewport,
        }).promise;

        const buffer = canvas.toBuffer('image/png');
        const outFile = `${outDir}/page-${String(i).padStart(2, '0')}.png`;
        writeFileSync(outFile, buffer);
        console.log(`Saved ${outFile}`);
    }

    console.log('Done!');
}

convertPdf().catch(console.error);
