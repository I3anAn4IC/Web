const pug = require('pug');
const fs = require('fs');
const path = require('path');

const compilePug = (file) => {
    const filePath = path.join(__dirname, 'src', 'pug', file);
    const htmlPath = path.join(__dirname, 'dist', file.replace('.pug', '.html'));

    const html = pug.renderFile(filePath, {
        pretty: true,
        basedir: path.join(__dirname, 'src', 'pug')
    });

    fs.writeFileSync(htmlPath, html);
    console.log(`Скомпилирован: ${file}`);
};

const pugFiles = fs.readdirSync(path.join(__dirname, 'src', 'pug'));
pugFiles.forEach(file => {
    if (file.endsWith('.pug')) {
        compilePug(file);
    }
});

console.log('Все файлы скомпилированы!');
