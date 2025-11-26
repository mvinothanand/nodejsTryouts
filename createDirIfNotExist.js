import { access, constants, mkdir } from 'fs/promises';
import path from 'path';

const createDirIfNotPresent = async (inputDirPath) => {
    const pathToDir = path.normalize(inputDirPath);
    let isValidDir = false;

    try {
        await access(pathToDir, constants.R_OK | constants.W_OK);
        isValidDir = true;
    } catch (error) {
        isValidDir = false;
    }

    if (!isValidDir) {
        try {
            await mkdir(pathToDir, { recursive: true });
            console.log(`Directory ${pathToDir} created successfully!`);
            return true;
        } catch(error) {
            console.log(`Directory ${pathToDir} could not be created.`);
            console.log(error);
            return false;
        }
    } else {
        console.log(`Directory ${pathToDir} is present.`)
        return true;
    }
}

await createDirIfNotPresent('./test');