const fs = require('fs');
const path = require('path');
const d = 'c:/Users/aa/IntelGraphicsProfiles/Downloads/عيادة_الاسنان';
const files = fs.readdirSync(d).filter(f => f.endsWith('.html')).map(f => path.join(d, f));

files.forEach(f => {
    let content = fs.readFileSync(f, 'utf8');
    
    // Remove loader
    content = content.replace(/<!-- ========== LOADER ========== -->/g, '');
    content = content.replace(/<div class="loader-wrapper">[\s\S]*?<div class="youtube-loader"><\/div>[\s\S]*?<\/div>[\s\S]*?<\/div>/g, '');

    // Sometimes the loader might be just:
    content = content.replace(/<div class="loader-wrapper">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/g, '');
    
    // Replace ALL Pexels images back to reliable Unsplash ones
    content = content.replace(/https:\/\/images\.pexels\.com\/photos\/3845625\/pexels-photo-3845625\.jpeg/g, 'https://images.unsplash.com/photo-1629909613654-28e377c37b09');
    content = content.replace(/https:\/\/images\.pexels\.com\/photos\/3779703\/pexels-photo-3779703\.jpeg/g, 'https://images.unsplash.com/photo-1551076805-e1869033e561');
    content = content.replace(/https:\/\/images\.pexels\.com\/photos\/3845722\/pexels-photo-3845722\.jpeg/g, 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99');
    content = content.replace(/https:\/\/images\.pexels\.com\/photos\/3845814\/pexels-photo-3845814\.jpeg/g, 'https://images.unsplash.com/photo-1579684385127-1ef15d508118');
    content = content.replace(/https:\/\/images\.pexels\.com\/photos\/3845759\/pexels-photo-3845759\.jpeg/g, 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787');
    content = content.replace(/https:\/\/images\.pexels\.com\/photos\/6502021\/pexels-photo-6502021\.jpeg/g, 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5');
    content = content.replace(/https:\/\/images\.pexels\.com\/photos\/7017688\/pexels-photo-7017688\.jpeg/g, 'https://images.unsplash.com/photo-1571772996211-2f02c9727629');
    content = content.replace(/https:\/\/images\.pexels\.com\/photos\/6502016\/pexels-photo-6502016\.jpeg/g, 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95');
    content = content.replace(/https:\/\/images\.pexels\.com\/photos\/6812836\/pexels-photo-6812836\.jpeg/g, 'https://images.unsplash.com/photo-1606265752439-1f18756aa5fc');
    content = content.replace(/https:\/\/images\.pexels\.com\/photos\/3779711\/pexels-photo-3779711\.jpeg/g, 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95');
    content = content.replace(/https:\/\/images\.pexels\.com\/photos\/3845736\/pexels-photo-3845736\.jpeg/g, 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe');
    content = content.replace(/https:\/\/images\.pexels\.com\/photos\/\d+\/pexels-photo-\d+\.jpeg/g, 'https://images.unsplash.com/photo-1512404169722-b94fef49969e'); // Fallback

    fs.writeFileSync(f, content);
});
console.log('Images replaced and loader removed successfully!');
