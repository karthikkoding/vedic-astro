const fs = require('fs');

const files = ['index.html', 'varga.html', 'archive.html', 'oracle.html', 'chart.html', 'ephemeris.html'];

files.forEach(file => {
  if (!fs.existsSync(file)) return;
  let content = fs.readFileSync(file, 'utf8');

  // Replace TopAppBar Buttons to Anchor tags
  content = content.replace(/<button class="([^"]*)">Visualizer<\/button>/g, '<a href="index.html" class="$1">Visualizer</a>');
  content = content.replace(/<button class="([^"]*)">Ephemeris<\/button>/g, '<a href="ephemeris.html" class="$1">Ephemeris</a>');
  content = content.replace(/<button class="([^"]*)">Oracle<\/button>/g, '<a href="oracle.html" class="$1">Oracle</a>');
  content = content.replace(/<button class="([^"]*)">Archive<\/button>/g, '<a href="archive.html" class="$1">Archive</a>');
  
  // Replace BottomNavBar anchor hrefs based on their inner text
  content = content.replace(/<a([^>]*)href="#"([^>]*)>([\s\S]*?)>Visualizer<\/span>([\s\S]*?)<\/a>/g, '<a$1href="index.html"$2>$3>Visualizer</span>$4</a>');
  content = content.replace(/<a([^>]*)href="#"([^>]*)>([\s\S]*?)>Ephemeris<\/span>([\s\S]*?)<\/a>/g, '<a$1href="ephemeris.html"$2>$3>Ephemeris</span>$4</a>');
  content = content.replace(/<a([^>]*)href="#"([^>]*)>([\s\S]*?)>Oracle<\/span>([\s\S]*?)<\/a>/g, '<a$1href="oracle.html"$2>$3>Oracle</span>$4</a>');
  content = content.replace(/<a([^>]*)href="#"([^>]*)>([\s\S]*?)>Archive<\/span>([\s\S]*?)<\/a>/g, '<a$1href="archive.html"$2>$3>Archive</span>$4</a>');
  
  fs.writeFileSync(file, content, 'utf8');
});

console.log('Navigation links updated.');
