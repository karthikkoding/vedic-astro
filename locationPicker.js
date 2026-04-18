/**
 * locationPicker.js — Indian City Location Picker with Coordinates
 * 
 * Provides a searchable dropdown of 120+ major Indian cities with
 * latitude, longitude, and timezone offset. Replaces plain text
 * input with a proper geocoded selector.
 */

const INDIAN_CITIES = [
  // Metros
  { name:"Mumbai", state:"Maharashtra", lat:19.076, lng:72.8777, tz:5.5 },
  { name:"Delhi", state:"Delhi", lat:28.6139, lng:77.209, tz:5.5 },
  { name:"New Delhi", state:"Delhi", lat:28.6139, lng:77.209, tz:5.5 },
  { name:"Bangalore", state:"Karnataka", lat:12.9716, lng:77.5946, tz:5.5 },
  { name:"Bengaluru", state:"Karnataka", lat:12.9716, lng:77.5946, tz:5.5 },
  { name:"Hyderabad", state:"Telangana", lat:17.385, lng:78.4867, tz:5.5 },
  { name:"Chennai", state:"Tamil Nadu", lat:13.0827, lng:80.2707, tz:5.5 },
  { name:"Kolkata", state:"West Bengal", lat:22.5726, lng:88.3639, tz:5.5 },
  // Tier-1
  { name:"Ahmedabad", state:"Gujarat", lat:23.0225, lng:72.5714, tz:5.5 },
  { name:"Pune", state:"Maharashtra", lat:18.5204, lng:73.8567, tz:5.5 },
  { name:"Jaipur", state:"Rajasthan", lat:26.9124, lng:75.7873, tz:5.5 },
  { name:"Lucknow", state:"Uttar Pradesh", lat:26.8467, lng:80.9462, tz:5.5 },
  { name:"Kanpur", state:"Uttar Pradesh", lat:26.4499, lng:80.3319, tz:5.5 },
  { name:"Nagpur", state:"Maharashtra", lat:21.1458, lng:79.0882, tz:5.5 },
  { name:"Indore", state:"Madhya Pradesh", lat:22.7196, lng:75.8577, tz:5.5 },
  { name:"Thane", state:"Maharashtra", lat:19.2183, lng:72.9781, tz:5.5 },
  { name:"Bhopal", state:"Madhya Pradesh", lat:23.2599, lng:77.4126, tz:5.5 },
  { name:"Visakhapatnam", state:"Andhra Pradesh", lat:17.6868, lng:83.2185, tz:5.5 },
  { name:"Patna", state:"Bihar", lat:25.6093, lng:85.1376, tz:5.5 },
  { name:"Vadodara", state:"Gujarat", lat:22.3072, lng:73.1812, tz:5.5 },
  { name:"Ghaziabad", state:"Uttar Pradesh", lat:28.6692, lng:77.4538, tz:5.5 },
  { name:"Ludhiana", state:"Punjab", lat:30.901, lng:75.8573, tz:5.5 },
  { name:"Agra", state:"Uttar Pradesh", lat:27.1767, lng:78.0081, tz:5.5 },
  { name:"Nashik", state:"Maharashtra", lat:19.9975, lng:73.7898, tz:5.5 },
  // Tier-2
  { name:"Varanasi", state:"Uttar Pradesh", lat:25.3176, lng:82.9739, tz:5.5 },
  { name:"Meerut", state:"Uttar Pradesh", lat:28.9845, lng:77.7064, tz:5.5 },
  { name:"Rajkot", state:"Gujarat", lat:22.3039, lng:70.8022, tz:5.5 },
  { name:"Srinagar", state:"Jammu & Kashmir", lat:34.0837, lng:74.7973, tz:5.5 },
  { name:"Aurangabad", state:"Maharashtra", lat:19.8762, lng:75.3433, tz:5.5 },
  { name:"Amritsar", state:"Punjab", lat:31.634, lng:74.8723, tz:5.5 },
  { name:"Prayagraj", state:"Uttar Pradesh", lat:25.4358, lng:81.8463, tz:5.5 },
  { name:"Allahabad", state:"Uttar Pradesh", lat:25.4358, lng:81.8463, tz:5.5 },
  { name:"Ranchi", state:"Jharkhand", lat:23.3441, lng:85.3096, tz:5.5 },
  { name:"Coimbatore", state:"Tamil Nadu", lat:11.0168, lng:76.9558, tz:5.5 },
  { name:"Jabalpur", state:"Madhya Pradesh", lat:23.1815, lng:79.9864, tz:5.5 },
  { name:"Gwalior", state:"Madhya Pradesh", lat:26.2183, lng:78.1828, tz:5.5 },
  { name:"Vijayawada", state:"Andhra Pradesh", lat:16.5062, lng:80.648, tz:5.5 },
  { name:"Jodhpur", state:"Rajasthan", lat:26.2389, lng:73.0243, tz:5.5 },
  { name:"Madurai", state:"Tamil Nadu", lat:9.9252, lng:78.1198, tz:5.5 },
  { name:"Raipur", state:"Chhattisgarh", lat:21.2514, lng:81.6296, tz:5.5 },
  { name:"Kota", state:"Rajasthan", lat:25.2138, lng:75.8648, tz:5.5 },
  { name:"Chandigarh", state:"Chandigarh", lat:30.7333, lng:76.7794, tz:5.5 },
  { name:"Guwahati", state:"Assam", lat:26.1445, lng:91.7362, tz:5.5 },
  { name:"Mysore", state:"Karnataka", lat:12.2958, lng:76.6394, tz:5.5 },
  { name:"Mysuru", state:"Karnataka", lat:12.2958, lng:76.6394, tz:5.5 },
  { name:"Tiruchirappalli", state:"Tamil Nadu", lat:10.7905, lng:78.7047, tz:5.5 },
  { name:"Bareilly", state:"Uttar Pradesh", lat:28.367, lng:79.4304, tz:5.5 },
  { name:"Aligarh", state:"Uttar Pradesh", lat:27.8974, lng:78.088, tz:5.5 },
  { name:"Jalandhar", state:"Punjab", lat:31.326, lng:75.5762, tz:5.5 },
  { name:"Bhubaneswar", state:"Odisha", lat:20.2961, lng:85.8245, tz:5.5 },
  { name:"Salem", state:"Tamil Nadu", lat:11.6643, lng:78.146, tz:5.5 },
  { name:"Warangal", state:"Telangana", lat:17.9784, lng:79.5941, tz:5.5 },
  { name:"Guntur", state:"Andhra Pradesh", lat:16.3067, lng:80.4365, tz:5.5 },
  { name:"Kochi", state:"Kerala", lat:9.9312, lng:76.2673, tz:5.5 },
  { name:"Dehradun", state:"Uttarakhand", lat:30.3165, lng:78.0322, tz:5.5 },
  { name:"Gorakhpur", state:"Uttar Pradesh", lat:26.7606, lng:83.3732, tz:5.5 },
  { name:"Bikaner", state:"Rajasthan", lat:28.0229, lng:73.3119, tz:5.5 },
  { name:"Noida", state:"Uttar Pradesh", lat:28.5355, lng:77.391, tz:5.5 },
  { name:"Jamshedpur", state:"Jharkhand", lat:22.8046, lng:86.2029, tz:5.5 },
  { name:"Cuttack", state:"Odisha", lat:20.4625, lng:85.883, tz:5.5 },
  { name:"Bhilai", state:"Chhattisgarh", lat:21.2094, lng:81.3784, tz:5.5 },
  { name:"Kolhapur", state:"Maharashtra", lat:16.705, lng:74.2433, tz:5.5 },
  { name:"Ajmer", state:"Rajasthan", lat:26.4499, lng:74.6399, tz:5.5 },
  { name:"Ujjain", state:"Madhya Pradesh", lat:23.1765, lng:75.7885, tz:5.5 },
  { name:"Siliguri", state:"West Bengal", lat:26.7271, lng:88.3953, tz:5.5 },
  { name:"Jhansi", state:"Uttar Pradesh", lat:25.4484, lng:78.5685, tz:5.5 },
  { name:"Jammu", state:"Jammu & Kashmir", lat:32.7266, lng:74.857, tz:5.5 },
  { name:"Mangalore", state:"Karnataka", lat:12.9141, lng:74.856, tz:5.5 },
  { name:"Nellore", state:"Andhra Pradesh", lat:14.4426, lng:79.9865, tz:5.5 },
  { name:"Udaipur", state:"Rajasthan", lat:24.5854, lng:73.7125, tz:5.5 },
  { name:"Davangere", state:"Karnataka", lat:14.4644, lng:75.9218, tz:5.5 },
  { name:"Belgaum", state:"Karnataka", lat:15.8497, lng:74.4977, tz:5.5 },
  { name:"Shimla", state:"Himachal Pradesh", lat:31.1048, lng:77.1734, tz:5.5 },
  { name:"Thiruvananthapuram", state:"Kerala", lat:8.5241, lng:76.9366, tz:5.5 },
  { name:"Trivandrum", state:"Kerala", lat:8.5241, lng:76.9366, tz:5.5 },
  { name:"Thrissur", state:"Kerala", lat:10.5276, lng:76.2144, tz:5.5 },
  { name:"Kozhikode", state:"Kerala", lat:11.2588, lng:75.7804, tz:5.5 },
  { name:"Calicut", state:"Kerala", lat:11.2588, lng:75.7804, tz:5.5 },
  { name:"Tirupati", state:"Andhra Pradesh", lat:13.6288, lng:79.4192, tz:5.5 },
  { name:"Mathura", state:"Uttar Pradesh", lat:27.4924, lng:77.6737, tz:5.5 },
  { name:"Vrindavan", state:"Uttar Pradesh", lat:27.5814, lng:77.6961, tz:5.5 },
  { name:"Haridwar", state:"Uttarakhand", lat:29.9457, lng:78.1642, tz:5.5 },
  { name:"Rishikesh", state:"Uttarakhand", lat:30.0869, lng:78.2676, tz:5.5 },
  { name:"Pushkar", state:"Rajasthan", lat:26.4897, lng:74.5511, tz:5.5 },
  { name:"Dwarka", state:"Gujarat", lat:22.2442, lng:68.9685, tz:5.5 },
  { name:"Puri", state:"Odisha", lat:19.8135, lng:85.8312, tz:5.5 },
  { name:"Ujjain", state:"Madhya Pradesh", lat:23.1828, lng:75.7772, tz:5.5 },
  { name:"Tirunelveli", state:"Tamil Nadu", lat:8.7139, lng:77.7567, tz:5.5 },
  { name:"Vellore", state:"Tamil Nadu", lat:12.9165, lng:79.1325, tz:5.5 },
  { name:"Erode", state:"Tamil Nadu", lat:11.341, lng:77.7172, tz:5.5 },
  { name:"Hubli", state:"Karnataka", lat:15.3647, lng:75.124, tz:5.5 },
  { name:"Dharwad", state:"Karnataka", lat:15.4589, lng:75.0078, tz:5.5 },
  { name:"Panaji", state:"Goa", lat:15.4909, lng:73.8278, tz:5.5 },
  { name:"Margao", state:"Goa", lat:15.2832, lng:73.9862, tz:5.5 },
  { name:"Imphal", state:"Manipur", lat:24.817, lng:93.9368, tz:5.5 },
  { name:"Shillong", state:"Meghalaya", lat:25.5788, lng:91.8933, tz:5.5 },
  { name:"Aizawl", state:"Mizoram", lat:23.7271, lng:92.7176, tz:5.5 },
  { name:"Kohima", state:"Nagaland", lat:25.6751, lng:94.1086, tz:5.5 },
  { name:"Agartala", state:"Tripura", lat:23.8315, lng:91.2868, tz:5.5 },
  { name:"Gangtok", state:"Sikkim", lat:27.3389, lng:88.6065, tz:5.5 },
  { name:"Itanagar", state:"Arunachal Pradesh", lat:27.0844, lng:93.6053, tz:5.5 },
  { name:"Dibrugarh", state:"Assam", lat:27.4728, lng:94.912, tz:5.5 },
  { name:"Silchar", state:"Assam", lat:24.8333, lng:92.7789, tz:5.5 },
  { name:"Dhanbad", state:"Jharkhand", lat:23.7957, lng:86.4304, tz:5.5 },
  { name:"Bokaro", state:"Jharkhand", lat:23.6693, lng:86.1511, tz:5.5 },
  { name:"Bilaspur", state:"Chhattisgarh", lat:22.0797, lng:82.1391, tz:5.5 },
  { name:"Korba", state:"Chhattisgarh", lat:22.3595, lng:82.7501, tz:5.5 },
  { name:"Rourkela", state:"Odisha", lat:22.2604, lng:84.8536, tz:5.5 },
  { name:"Sambalpur", state:"Odisha", lat:21.4669, lng:83.9812, tz:5.5 },
  { name:"Surat", state:"Gujarat", lat:21.1702, lng:72.8311, tz:5.5 },
  { name:"Bhavnagar", state:"Gujarat", lat:21.7645, lng:72.1519, tz:5.5 },
  { name:"Jamnagar", state:"Gujarat", lat:22.4707, lng:70.0577, tz:5.5 },
  { name:"Junagadh", state:"Gujarat", lat:21.5222, lng:70.4579, tz:5.5 },
  { name:"Anand", state:"Gujarat", lat:22.5645, lng:72.928, tz:5.5 },
  { name:"Gandhinagar", state:"Gujarat", lat:23.2156, lng:72.6369, tz:5.5 },
  { name:"Rohtak", state:"Haryana", lat:28.8955, lng:76.6066, tz:5.5 },
  { name:"Hisar", state:"Haryana", lat:29.1492, lng:75.7217, tz:5.5 },
  { name:"Panipat", state:"Haryana", lat:29.3909, lng:76.9635, tz:5.5 },
  { name:"Karnal", state:"Haryana", lat:29.6857, lng:76.9905, tz:5.5 },
  { name:"Faridabad", state:"Haryana", lat:28.4089, lng:77.3178, tz:5.5 },
  { name:"Gurugram", state:"Haryana", lat:28.4595, lng:77.0266, tz:5.5 },
  { name:"Gurgaon", state:"Haryana", lat:28.4595, lng:77.0266, tz:5.5 },
  { name:"Amravati", state:"Maharashtra", lat:20.9374, lng:77.7796, tz:5.5 },
  { name:"Solapur", state:"Maharashtra", lat:17.6599, lng:75.9064, tz:5.5 },
  { name:"Sangli", state:"Maharashtra", lat:16.8524, lng:74.5815, tz:5.5 },
  { name:"Nanded", state:"Maharashtra", lat:19.1383, lng:77.3210, tz:5.5 },
  { name:"Latur", state:"Maharashtra", lat:18.4088, lng:76.5604, tz:5.5 },
  { name:"Patiala", state:"Punjab", lat:30.3398, lng:76.3869, tz:5.5 },
  { name:"Bathinda", state:"Punjab", lat:30.2110, lng:74.9455, tz:5.5 },
  { name:"Hoshiarpur", state:"Punjab", lat:31.5143, lng:75.9115, tz:5.5 },
  { name:"Mohali", state:"Punjab", lat:30.7046, lng:76.7179, tz:5.5 },
  { name:"Ayodhya", state:"Uttar Pradesh", lat:26.7922, lng:82.1998, tz:5.5 },
  { name:"Moradabad", state:"Uttar Pradesh", lat:28.8386, lng:78.7733, tz:5.5 },
  { name:"Saharanpur", state:"Uttar Pradesh", lat:29.9680, lng:77.5510, tz:5.5 },
  { name:"Muzaffarnagar", state:"Uttar Pradesh", lat:29.4727, lng:77.7085, tz:5.5 },
  { name:"Firozabad", state:"Uttar Pradesh", lat:27.1591, lng:78.3957, tz:5.5 },
  { name:"Rae Bareli", state:"Uttar Pradesh", lat:26.2345, lng:81.2340, tz:5.5 },
  { name:"Sultanpur", state:"Uttar Pradesh", lat:26.2648, lng:82.0727, tz:5.5 },
  { name:"Unnao", state:"Uttar Pradesh", lat:26.5393, lng:80.4880, tz:5.5 },
];

/**
 * Initialize a location picker on the given container.
 * @param {string} containerId - ID of the container div
 * @param {object} opts - { defaultCity, onSelect(city) }
 */
function initLocationPicker(containerId, opts = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const defaultCity = opts.defaultCity || 'Delhi';
  const onSelect = opts.onSelect || function(){};
  
  // Find default
  const defaultMatch = INDIAN_CITIES.find(c => 
    c.name.toLowerCase() === defaultCity.toLowerCase()
  ) || INDIAN_CITIES[1]; // Delhi fallback

  // Build HTML
  container.innerHTML = `
    <div class="space-y-2">
      <div class="relative">
        <div class="flex items-center gap-2 bg-[#0e0e14] border border-[#5a4136]/30 focus-within:border-[#ff6b00]/50 transition-all rounded-sm overflow-hidden">
          <span class="material-symbols-outlined text-sm text-[#ffb693] pl-3">location_on</span>
          <input id="${containerId}-search" 
            class="bg-transparent border-none text-[#e4e1ea] focus:ring-0 focus:outline-none p-3 pl-0 text-sm font-medium w-full uppercase placeholder:text-[#5a4136]" 
            type="text" 
            value="${defaultMatch.name.toUpperCase()}, ${defaultMatch.state.toUpperCase()}"
            placeholder="SEARCH CITY..."
            autocomplete="off"/>
          <span class="material-symbols-outlined text-xs text-slate-600 pr-3 pointer-events-none">unfold_more</span>
        </div>
        <div id="${containerId}-dropdown" 
          class="absolute left-0 right-0 top-full mt-1 bg-[#1b1b22] border border-[#5a4136]/40 max-h-[240px] overflow-y-auto z-50 hidden shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
          style="scrollbar-width:thin;">
        </div>
      </div>
      <div class="flex items-center gap-4">
        <div class="flex items-center gap-1.5">
          <span class="text-[9px] tracking-widest text-slate-500 uppercase font-bold">Lat</span>
          <span id="${containerId}-lat" class="text-[11px] font-mono text-[#9ccaff]">${defaultMatch.lat.toFixed(4)}°</span>
        </div>
        <div class="flex items-center gap-1.5">
          <span class="text-[9px] tracking-widest text-slate-500 uppercase font-bold">Lng</span>
          <span id="${containerId}-lng" class="text-[11px] font-mono text-[#9ccaff]">${defaultMatch.lng.toFixed(4)}°</span>
        </div>
        <div class="flex items-center gap-1.5 ml-auto">
          <span class="text-[9px] tracking-widest text-slate-500 uppercase font-bold">TZ</span>
          <span class="text-[11px] font-mono text-slate-500">UTC+${defaultMatch.tz}</span>
        </div>
      </div>
    </div>
  `;

  const searchInput = document.getElementById(`${containerId}-search`);
  const dropdown = document.getElementById(`${containerId}-dropdown`);
  const latDisplay = document.getElementById(`${containerId}-lat`);
  const lngDisplay = document.getElementById(`${containerId}-lng`);

  // Store selected city data on the container
  container._selectedCity = { ...defaultMatch };

  function selectCity(city) {
    container._selectedCity = { ...city };
    searchInput.value = `${city.name.toUpperCase()}, ${city.state.toUpperCase()}`;
    latDisplay.textContent = `${city.lat.toFixed(4)}°`;
    lngDisplay.textContent = `${city.lng.toFixed(4)}°`;
    dropdown.classList.add('hidden');
    searchInput.blur();
    onSelect(city);
  }

  function renderDropdown(filter) {
    const q = (filter || '').toLowerCase().replace(/[\s,]+/g, '');
    let results = INDIAN_CITIES;
    if (q.length > 0) {
      results = INDIAN_CITIES.filter(c => {
        const combined = (c.name + c.state).toLowerCase().replace(/[\s,]+/g, '');
        return combined.includes(q);
      });
    }
    // Limit to 20 results
    results = results.slice(0, 20);

    if (results.length === 0) {
      dropdown.innerHTML = `<div class="px-4 py-3 text-xs text-slate-500">No cities found</div>`;
    } else {
      dropdown.innerHTML = results.map(c => `
        <div class="loc-option px-4 py-2.5 hover:bg-[#ff6b00]/10 cursor-pointer transition-colors flex justify-between items-center border-b border-white/3"
          data-name="${c.name}" data-state="${c.state}" data-lat="${c.lat}" data-lng="${c.lng}" data-tz="${c.tz}">
          <div>
            <span class="text-sm font-bold">${c.name}</span>
            <span class="text-[10px] text-slate-500 ml-2">${c.state}</span>
          </div>
          <span class="text-[9px] font-mono text-slate-600">${c.lat.toFixed(2)}°, ${c.lng.toFixed(2)}°</span>
        </div>
      `).join('');

      // Click handlers
      dropdown.querySelectorAll('.loc-option').forEach(opt => {
        opt.addEventListener('click', () => {
          selectCity({
            name: opt.dataset.name,
            state: opt.dataset.state,
            lat: parseFloat(opt.dataset.lat),
            lng: parseFloat(opt.dataset.lng),
            tz: parseFloat(opt.dataset.tz)
          });
        });
      });
    }
    dropdown.classList.remove('hidden');
  }

  // Events
  searchInput.addEventListener('focus', () => {
    searchInput.select();
    renderDropdown(searchInput.value);
  });

  searchInput.addEventListener('input', () => {
    renderDropdown(searchInput.value);
  });

  // Close dropdown on outside click
  document.addEventListener('click', (e) => {
    if (!container.contains(e.target)) {
      dropdown.classList.add('hidden');
    }
  });

  // Keyboard navigation
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dropdown.classList.add('hidden');
      searchInput.blur();
    }
    if (e.key === 'Enter') {
      const first = dropdown.querySelector('.loc-option');
      if (first) first.click();
    }
  });

  // Fire initial select
  onSelect(defaultMatch);

  return {
    getCity: () => container._selectedCity,
    setCity: (name) => {
      const city = INDIAN_CITIES.find(c => c.name.toLowerCase() === name.toLowerCase());
      if (city) selectCity(city);
    }
  };
}

/**
 * Get the selected location from a picker.
 * @param {string} containerId 
 * @returns {{ name, state, lat, lng, tz }}
 */
function getSelectedLocation(containerId) {
  const container = document.getElementById(containerId);
  return container?._selectedCity || { name:'Delhi', state:'Delhi', lat:28.6139, lng:77.209, tz:5.5 };
}

// Export
window.INDIAN_CITIES = INDIAN_CITIES;
window.initLocationPicker = initLocationPicker;
window.getSelectedLocation = getSelectedLocation;
