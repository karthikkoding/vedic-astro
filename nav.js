document.addEventListener("DOMContentLoaded", () => {
    const pathName = window.location.pathname.split('/').pop() || 'janma.html';
    
    // Active tab highlighting
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        if(btn.getAttribute('data-page') === pathName) {
            btn.classList.remove('text-slate-500');
            btn.classList.add('bg-orange-600/10', 'text-orange-500', 'border-t-2', 'border-orange-500');
            const icon = btn.querySelector('.material-symbols-outlined');
            if(icon) icon.style.fontVariationSettings = "'FILL' 1";
        }
    });

    // Dynamic page title
    const titleMap = {
        'janma.html': 'Janma Kundli',
        'varga.html': 'Dasha & Varga',
        'gochar.html': 'Gochar (Transits)',
        'matching.html': 'Kundli Matching',
        'archive.html': 'Archive'
    };
    const headerTitle = document.getElementById('header-page-title');
    if(headerTitle) {
        headerTitle.innerText = titleMap[pathName] || 'AstroChat';
    }
});
