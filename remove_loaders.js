const fs = require('fs');
const path = require('path');
const d = 'c:/Users/aa/IntelGraphicsProfiles/Downloads/عيادة_الاسنان';
const files = fs.readdirSync(d).filter(f => f.endsWith('.html')).map(f => path.join(d, f));

files.forEach(f => {
    let content = fs.readFileSync(f, 'utf8');
    
    // Using simple substring replacement handles Windows vs Unix correctly if we replace piece by piece
    content = content.replace('<!-- ========== LOADER ========== -->', '');
    content = content.replace('<div class="loader-wrapper">\r\n        <div class="loader-content">\r\n            <div class="youtube-loader"></div>\r\n        </div>\r\n    </div>', '');
    content = content.replace('<div class="loader-wrapper">\n        <div class="loader-content">\n            <div class="youtube-loader"></div>\n        </div>\n    </div>', '');
    
    // To be absolutely sure, let's use regex that matches arbitrary spaces around tags
    content = content.replace(/<div class="loader-wrapper">\s*<div class="loader-content">\s*<div class="youtube-loader"><\/div>\s*<\/div>\s*<\/div>/g, '');

    fs.writeFileSync(f, content);
});
console.log('Loaders removed successfully!');
