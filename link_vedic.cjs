const fs = require('fs');

const files = ['janma.html', 'gochar.html', 'matching.html'];

files.forEach(file => {
  if (!fs.existsSync(file)) return;
  let content = fs.readFileSync(file, 'utf8');

  // Regex to replace href="#" inside a tags containing specific span texts
  content = content.replace(/<a([^>]*)href="#"([^>]*)>([\s\S]*?)>KUNDLI<\/span>([\s\S]*?)<\/a>/g, '<a$1href="janma.html"$2>$3>KUNDLI</span>$4</a>');
  content = content.replace(/<a([^>]*)href="#"([^>]*)>([\s\S]*?)>DASHA<\/span>([\s\S]*?)<\/a>/g, '<a$1href="varga.html"$2>$3>DASHA</span>$4</a>');
  content = content.replace(/<a([^>]*)href="#"([^>]*)>([\s\S]*?)>GOCHAR<\/span>([\s\S]*?)<\/a>/g, '<a$1href="gochar.html"$2>$3>GOCHAR</span>$4</a>');
  content = content.replace(/<a([^>]*)href="#"([^>]*)>([\s\S]*?)>MATCHING<\/span>([\s\S]*?)<\/a>/g, '<a$1href="matching.html"$2>$3>MATCHING</span>$4</a>');
  content = content.replace(/<a([^>]*)href="#"([^>]*)>([\s\S]*?)>ARCHIVE<\/span>([\s\S]*?)<\/a>/g, '<a$1href="archive.html"$2>$3>ARCHIVE</span>$4</a>');
  
  // For the header texts which might not have spans around the text directly but are a tags with text
  content = content.replace(/<a([^>]*)href="#"([^>]*)>KUNDLI<\/a>/g, '<a$1href="janma.html"$2>KUNDLI</a>');
  content = content.replace(/<a([^>]*)href="#"([^>]*)>DASHA<\/a>/g, '<a$1href="varga.html"$2>DASHA</a>');
  content = content.replace(/<a([^>]*)href="#"([^>]*)>GOCHAR<\/a>/g, '<a$1href="gochar.html"$2>GOCHAR</a>');
  content = content.replace(/<a([^>]*)href="#"([^>]*)>MATCHING<\/a>/g, '<a$1href="matching.html"$2>MATCHING</a>');
  content = content.replace(/<a([^>]*)href="#"([^>]*)>ARCHIVE<\/a>/g, '<a$1href="archive.html"$2>ARCHIVE</a>');

  // Fix the div based navigation in gochar.html that was not an anchor tag
  content = content.replace(/<div class="([^"]*) flex flex-col items-center justify-center([^>]*)>([\s\S]*?)>KUNDLI<\/span>([\s\S]*?)<\/div>/g, '<a href="janma.html" class="$1 flex flex-col items-center justify-center$2>$3>KUNDLI</span>$4</a>');
  content = content.replace(/<div class="([^"]*) flex flex-col items-center justify-center([^>]*)>([\s\S]*?)>DASHA<\/span>([\s\S]*?)<\/div>/g, '<a href="varga.html" class="$1 flex flex-col items-center justify-center$2>$3>DASHA</span>$4</a>');
  content = content.replace(/<div class="([^"]*) flex flex-col items-center justify-center([^>]*)>([\s\S]*?)>GOCHAR<\/span>([\s\S]*?)<\/div>/g, '<a href="gochar.html" class="$1 flex flex-col items-center justify-center$2>$3>GOCHAR</span>$4</a>');
  content = content.replace(/<div class="([^"]*) flex flex-col items-center justify-center([^>]*)>([\s\S]*?)>MATCHING<\/span>([\s\S]*?)<\/div>/g, '<a href="matching.html" class="$1 flex flex-col items-center justify-center$2>$3>MATCHING</span>$4</a>');
  content = content.replace(/<div class="([^"]*) flex flex-col items-center justify-center([^>]*)>([\s\S]*?)>ARCHIVE<\/span>([\s\S]*?)<\/div>/g, '<a href="archive.html" class="$1 flex flex-col items-center justify-center$2>$3>ARCHIVE</span>$4</a>');


  fs.writeFileSync(file, content, 'utf8');
});

console.log('Vedic Links Updated');
