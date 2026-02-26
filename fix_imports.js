const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function (file) {
        file = dir + '/' + file;
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(file));
        } else if (file.endsWith('.js')) {
            results.push(file);
        }
    });
    return results;
}

const files = walk('Src');

files.forEach(f => {
    let content = fs.readFileSync(f, 'utf8');

    // Check if the file uses useWindowDimensions but hasn't imported it statically
    if (content.includes('useWindowDimensions()') || content.includes('useWindowDimensions;')) {
        let importMatch = content.match(/import\s+{([^}]*Dimensions[^}]*)}\s+from\s+['"]react-native['"]/);

        if (importMatch && !importMatch[1].includes('useWindowDimensions')) {
            // Append it to the existing destructuring block
            let newImport = `import {${importMatch[1]}, useWindowDimensions} from 'react-native'`;
            content = content.replace(importMatch[0], newImport);
            fs.writeFileSync(f, content);
            console.log('Added useWindowDimensions import to ' + f);
        }
    }
});
