import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const htmlFilesDir = path.join(__dirname, '../public/html-files');
const outputFilePath = path.join(__dirname, '../public/fileList.json');

function getFiles() {
  try {
    const files = fs.readdirSync(htmlFilesDir);
    const fileList = files
      .filter(file => file.endsWith('.html'))
      .map(file => {
        const stats = fs.statSync(path.join(htmlFilesDir, file));
        return {
          name: file,
          ctime: stats.birthtime
        };
      })
      .sort((a, b) => b.ctime.getTime() - a.ctime.getTime());
    
    fs.writeFileSync(outputFilePath, JSON.stringify(fileList, null, 2));
    console.log('Successfully generated fileList.json');
  } catch (err) {
    console.error('Error generating file list:', err);
  }
}

getFiles();
