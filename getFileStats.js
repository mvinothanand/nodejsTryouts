import fs from 'node:fs/promises';
import path from 'node:path';

async function getFileStats(fileOrDirName) {
    const filePath = path.join(fileOrDirName);
    try {
        const stats = await fs.stat(filePath);
        console.log('file stats ready');
        console.log('Full stats: ')
        console.log(stats);
        console.log(`isDir: ${stats.isDirectory()}`);
        console.log(`isFile: ${stats.isFile()}`);
    } catch(error) {
        console.log('error occured')
        console.log(error);
    }
}

await getFileStats('./dummy1');