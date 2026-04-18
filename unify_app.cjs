const fs = require('fs');
const path = require('path');

const files = ['janma.html', 'varga.html', 'gochar.html', 'matching.html', 'archive.html'];
const dir = path.join(__dirname);

const headerHtml = `<!-- Top Navigation Bar -->
<header class="flex justify-between items-center px-6 py-4 w-full z-50 bg-[#131319] dark:bg-[#131319] border-b border-orange-500/10 shadow-[0px_0px_20px_rgba(255,107,0,0.08)] sticky top-0">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-orange-600 dark:text-orange-500" data-icon="settings_input_component">settings_input_component</span>
<h1 class="font-['Space_Grotesk'] tracking-tight text-sm uppercase font-bold text-on-surface">CELESTIAL_OBSERVER_V1.0</h1>
</div>
<div class="text-orange-500 font-bold tracking-widest text-lg uppercase font-headline hidden md:block" id="header-page-title"></div>
<div class="flex gap-4">
<button class="material-symbols-outlined text-slate-500 hover:bg-orange-500/5 transition-colors p-2" data-icon="share">share</button>
<button class="material-symbols-outlined text-slate-500 hover:bg-orange-500/5 transition-colors p-2" data-icon="download">download</button>
</div>
</header>`;

const navHtml = `<!-- Bottom Navigation Bar -->
<nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 md:px-4 pb-4 pt-2 bg-[#131319]/90 backdrop-blur-xl border-t border-white/5" id="global-bottom-nav">
<a class="nav-btn flex flex-col items-center justify-center py-1 px-2 md:px-3 group text-slate-500 transition-all" data-page="janma.html" href="janma.html">
<span class="material-symbols-outlined mb-1 group-hover:text-orange-400 transition-all text-xl md:text-2xl" data-icon="brightness_low">brightness_low</span>
<span class="font-['Space_Grotesk'] text-[9px] md:text-[10px] tracking-widest font-medium uppercase">KUNDLI</span>
</a>
<a class="nav-btn flex flex-col items-center justify-center py-1 px-2 md:px-3 group text-slate-500 transition-all" data-page="varga.html" href="varga.html">
<span class="material-symbols-outlined mb-1 group-hover:text-orange-400 transition-all text-xl md:text-2xl" data-icon="timelapse">timelapse</span>
<span class="font-['Space_Grotesk'] text-[9px] md:text-[10px] tracking-widest font-medium uppercase">DASHA</span>
</a>
<a class="nav-btn flex flex-col items-center justify-center py-1 px-2 md:px-3 group text-slate-500 transition-all" data-page="gochar.html" href="gochar.html">
<span class="material-symbols-outlined mb-1 group-hover:text-orange-400 transition-all text-xl md:text-2xl" data-icon="explore">explore</span>
<span class="font-['Space_Grotesk'] text-[9px] md:text-[10px] tracking-widest font-medium uppercase">GOCHAR</span>
</a>
<a class="nav-btn flex flex-col items-center justify-center py-1 px-2 md:px-3 group text-slate-500 transition-all" data-page="matching.html" href="matching.html">
<span class="material-symbols-outlined mb-1 group-hover:text-orange-400 transition-all text-xl md:text-2xl" data-icon="join_inner">join_inner</span>
<span class="font-['Space_Grotesk'] text-[9px] md:text-[10px] tracking-widest font-medium uppercase">MATCHING</span>
</a>
<a class="nav-btn flex flex-col items-center justify-center py-1 px-2 md:px-3 group text-slate-500 transition-all" data-page="archive.html" href="archive.html">
<span class="material-symbols-outlined mb-1 group-hover:text-orange-400 transition-all text-xl md:text-2xl" data-icon="inventory_2">inventory_2</span>
<span class="font-['Space_Grotesk'] text-[9px] md:text-[10px] tracking-widest font-medium uppercase">ARCHIVE</span>
</a>
</nav>
<script src="nav.js"></script>
</body>`;

files.forEach(file => {
    const filePath = path.join(dir, file);
    if (!fs.existsSync(filePath)) {
        console.warn('File not found:', file);
        return;
    }
    
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace Tops
    content = content.replace(/<header[\s\S]*?<\/header>/i, headerHtml);
    
    // Remove old bottom navs
    content = content.replace(/(<!-- Navigation Shells -->[\s\S]*?)?<!-- BottomNavBar -->[\s\S]*?<\/nav>/i, '');
    content = content.replace(/<!-- Bottom Navigation Bar -->[\s\S]*?<\/nav>/i, '');

    // For archive.html, remove Mobile menu drawer
    content = content.replace(/<div class="fixed inset-y-0 left-0 z-\[60\][\s\S]*?<\/div>\s*<\/nav>\s*<\/div>/i, '');

    // Replace the final </body> tag
    content = content.replace(/<\/body>/i, navHtml);

    fs.writeFileSync(filePath, content);
});

console.log("Unified Navigation applied to all modules!");
