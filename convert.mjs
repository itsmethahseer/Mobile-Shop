import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dirsToConvert = [
  { name: 'HomeWeb', path: '../Home web/code.html' },
  { name: 'CartWeb', path: '../web cart section/code.html' },
  { name: 'ProductWeb', path: '../individual product section web/code.html' },
  { name: 'ProfileWeb', path: '../web profile section/code.html' },
  { name: 'HomeMobile', path: '../Home mobile/code.html' },
  { name: 'CartMobile', path: '../YOur cart section/code.html' },
  { name: 'ProductMobile', path: '../ind product add to cart section mobile/code.html' },
  { name: 'ProfileMobile', path: '../mobile profile section of user/code.html' }
];

function convertHtmlToJsx(html) {
  // Extract body content
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (!bodyMatch) return '';
  let jsx = bodyMatch[1];
  
  // Convert class to className
  jsx = jsx.replace(/class="/g, 'className="');
  
  // Convert for to htmlFor
  jsx = jsx.replace(/for="/g, 'htmlFor="');
  
  // Handle style="background-image: url('...')"
  jsx = jsx.replace(/style="background-image:\s*url\('([^']+)'\)"/g, 'style={{ backgroundImage: `url(\'$1\')` }}');
  jsx = jsx.replace(/style="background-image:\s*url\([^']'([^']+)'\)"/g, 'style={{ backgroundImage: `url(\'$1\')` }}');

  // Handle simple inline styles like font-variation-settings
  jsx = jsx.replace(/style="font-variation-settings:\s*'([^']+)'\s*([^;]+);"/g, 'style={{ fontVariationSettings: `\'$1\' $2` }}');

  // Replace HTML comments
  jsx = jsx.replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}');

  // SVG specific attributes (just a few common ones if they exist)
  jsx = jsx.replace(/fill-rule/g, 'fillRule');
  jsx = jsx.replace(/clip-rule/g, 'clipRule');
  jsx = jsx.replace(/stroke-width/g, 'strokeWidth');
  jsx = jsx.replace(/stroke-linecap/g, 'strokeLinecap');
  jsx = jsx.replace(/stroke-linejoin/g, 'strokeLinejoin');

  // Remove script tags
  jsx = jsx.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');

  // Provide a wrapper fragment if multiple top-level elements exist
  return `<>\n${jsx}\n</>`;
}

for (const dir of dirsToConvert) {
  const filePath = path.resolve(__dirname, dir.path);
  if (fs.existsSync(filePath)) {
    const html = fs.readFileSync(filePath, 'utf-8');
    const jsxContent = convertHtmlToJsx(html);
    
    const componentCode = `import React from 'react';\n\nexport default function ${dir.name}() {\n  return (\n    ${jsxContent}\n  );\n}\n`;
    fs.writeFileSync(path.resolve(__dirname, `src/${dir.name}.jsx`), componentCode);
    console.log(`Generated src/${dir.name}.jsx`);
  } else {
    console.warn(`File not found: ${filePath}`);
  }
}
