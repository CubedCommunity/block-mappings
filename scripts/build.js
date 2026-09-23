import { Dirent } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";

const JSON_EXT = '.json';
const FILENAME_ANY = 'any';
const KEY_SCHEMA = '$schema';

/**
 * @param {string} _path
 * @return {string}
 */
function resolvePath(_path) {
    if (path.isAbsolute(_path)) {
        return path.normalize(_path);
    }

    return path.normalize(path.resolve(process.cwd(), _path));
}

/**
 * @param {Dirent<string>} entry
 */
function isAnyFile(entry) {
    const info = path.parse(path.join(entry.parentPath, entry.name));
    return info.name === FILENAME_ANY && info.ext === JSON_EXT;
}

/**
 * @param {Dirent<string>} entry
 * @returns {Promise<Record<string,object>>}
 */
async function readNamespace(entry) {
    const dirPath = path.join(entry.parentPath, entry.name);

    const result = {};
    const files = await fs.readdir(dirPath, { withFileTypes: true });

    for (let file of files) {
        let filePath = path.join(file.parentPath, file.name);
        let pathInfo = path.parse(filePath);

        if (file.isFile() && pathInfo.ext === JSON_EXT) {
            let content = await readFileJson(filePath);
            if (!content) {
                continue;
            }
            result[pathInfo.name] = content;
        }
    }

    return result;
}

/**
 * @param {string} file
 * @returns {Promise<object|null>}
 */
async function readFileJson(file) {
    const content = JSON.parse( (await fs.readFile(file)).toString() );

    if (!content || typeof content !== 'object' || Array.isArray(content)) {
        return null;
    }

    delete content[KEY_SCHEMA];

    return Object.keys(content).length ? content : null;
}

async function main() {
    try {
        const output = {
            blocks: {}
        };

        const blocksDir = await fs.readdir(resolvePath('blocks'), { withFileTypes: true });

        for await (let entry of blocksDir) {
            if (entry.isDirectory()) {
                let namespace = await readNamespace(entry);

                Object.keys(namespace).sort().forEach(key => {
                    output.blocks[entry.name + ':' + key] = namespace[key];
                });
            }
            else if (entry.isFile() && isAnyFile(entry)) {
                let content = await readFileJson( path.join(entry.parentPath, entry.name) );
                if (content) {
                    output.blocks['*'] = content;
                }
            }
        }

        // production build
        await fs.writeFile(
            resolvePath('mappings.json'),
            JSON.stringify(output)
        );
        // debug build
        await fs.writeFile(
            resolvePath('mappings-debug.json'),
            JSON.stringify(output, null, 4)
        );
    }
    catch (e) {
        console.error(e);
    }
}

main();
