const fs = require('fs');
const path = require('path');

const targetContent = `            <div class="d-flex flex-column gap-2 mt-5 w-75 text-center">
                <a href="login.html" class="btn-custom btn-custom-outline w-100 py-2">Login</a>
            </div>`;

const replacementContent = `            <div class="d-flex flex-column gap-2 mt-5 w-75 text-center d-sm-none">
                <a href="login.html" class="btn-custom btn-custom-outline w-100 py-2">Login</a>
            </div>`;

const files = fs.readdirSync('.').filter(file => file.endsWith('.html'));

files.forEach(file => {
    const filePath = path.join('.', file);
    const content = fs.readFileSync(filePath, 'utf8');
    if (content.includes(targetContent)) {
        const newContent = content.replace(targetContent, replacementContent);
        fs.writeFileSync(filePath, newContent, 'utf8');
        console.log(`Updated ${file}`);
    } else {
        console.log(`Target not found in ${file}`);
    }
});
