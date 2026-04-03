const fs = require('fs');
const path = require('path');
const d = 'c:/Users/aa/IntelGraphicsProfiles/Downloads/عيادة_الاسنان';
const files = fs.readdirSync(d).filter(f => f.endsWith('.html')).map(f => path.join(d, f));

const loaderCode = `
    <!-- ========== LOADER ========== -->
    <div class="loader-wrapper">
        <div class="loader-content">
            <div class="youtube-loader"></div>
        </div>
    </div>
`;

files.forEach(f => {
    let content = fs.readFileSync(f, 'utf8');
    
    // Completely remove old commented or uncommented loaders
    content = content.replace(/<!--\s*LOADER\s*[\s\S]*?<\/div>\s*-->/gi, '');
    content = content.replace(/<!--\s*<div class="loader-wrapper"[\s\S]*?<\/div>\s*-->/gi, '');
    content = content.replace(/<!-- ========== LOADER ========== -->/g, '');
    content = content.replace(/<div class="loader-wrapper">[\s\S]*?<div class="youtube-loader"><\/div>[\s\S]*?<\/div>[\s\S]*?<\/div>/g, '');
    content = content.replace(/<div class="loader-wrapper">\s*<div class="loader-content">\s*<div class="youtube-loader"><\/div>\s*<\/div>\s*<\/div>/g, '');

    // Now insert the fresh loader right after <body> tag
    if (content.includes('<body>')) {
        content = content.replace('<body>', '<body>\n' + loaderCode);
    }

    fs.writeFileSync(f, content);
});
console.log('Loader successfully injected!');
