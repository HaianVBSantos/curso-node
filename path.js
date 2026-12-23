const path = require('path');

console.log(path.basename('C:\\Context-mobile-med\\curso-node\\index.html'));
console.log(path.normalize('C:\\Context-mobile-med\\curso-node\\dir\\subdir\\..'));
console.log('join path', path.join('C:\\Context-mobile-med\\curso-node', 'dir', 'subdir'));

console.log('resolve path', path.resolve('path.js'));
console.log('extension', path.extname('path.js'));
