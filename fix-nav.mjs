import fs from 'fs';

let content = fs.readFileSync('src/components/AppNavbar.jsx', 'utf8');

// Replace web-apps first
content = content.replace(/href="#web-apps"/g, 'href="/web-applications"');
// Replace all remaining href="#" with href="/#"
content = content.replace(/href="#/g, 'href="/#');

fs.writeFileSync('src/components/AppNavbar.jsx', content);
