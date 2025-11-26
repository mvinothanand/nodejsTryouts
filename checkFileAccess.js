import { access, constants } from 'node:fs/promises';
import path from 'path';

const isFileOrDirAccessible = async (inputPath) => {
    const pathToFileOrDir = path.join(inputPath);
    try {
        await access(pathToFileOrDir, constants.R_OK | constants.W_OK); // checks if read and write access available on the file/dir
        return true;
    } catch (error) {
        return false;
    }
}

const result = await isFileOrDirAccessible('./dummy.txt');
console.log(`${result ? 'can access' : 'no access'}`);