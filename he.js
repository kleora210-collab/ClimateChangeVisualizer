const input = document.querySelector("#input");
const output = document.querySelector("#output");
const button = document.querySelector("#button");
const charts = {};

// List of all countries, all 50 US states, and major world regions
const suggestionsList = Array.from(new Set([
    // Continents
    "Africa", "Antarctica", "Asia", "Europe", "North America", "Oceania", "South America",
    // Subcontinents
    "Northern Africa", "Sub-Saharan Africa", "Eastern Africa", "Middle Africa", "Southern Africa", "Western Africa",
    "Northern America", "Central America", "Caribbean",
    "Northern Europe", "Western Europe", "Eastern Europe", "Southern Europe",
    "Central Asia", "Eastern Asia", "South-Eastern Asia", "Southern Asia", "Western Asia",
    "Australia and New Zealand", "Melanesia", "Micronesia", "Polynesia",
    // UN geoscheme regions
    "Arab States", "Baltic States", "Balkans", "Caucasus", "Commonwealth of Independent States", "East Asia", "Eastern Africa", "Eastern Asia", "Eastern Europe", "Latin America and the Caribbean", "Least Developed Countries", "Landlocked Developing Countries", "Middle East", "Small Island Developing States", "South Asia", "Southern Africa", "Southern Asia", "Southern Europe", "Sub-Saharan Africa", "Western Africa", "Western Asia",
    // Major cultural/geographical regions
    "Maghreb", "Mashriq", "Levant", "Horn of Africa", "Sahel", "Patagonia", "Lapland", "Siberia", "Amazon", "Andes", "Alps", "Great Plains", "Midwest", "Great Lakes", "Scandinavia", "Iberian Peninsula", "Balkan Peninsula", "British Isles", "Benelux", "French Riviera", "Crimea", "Transcaucasia", "Mesoamerica", "Southeast Asia",
    // All countries (UN member states and widely recognized)
    "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria",
    "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan",
    "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia",
    "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo (Congo-Brazzaville)", "Costa Rica",
    "Croatia", "Cuba", "Cyprus", "Czech Republic", "Democratic Republic of the Congo", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador",
    "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Fiji", "Finland", "France",
    "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau",
    "Guyana", "Haiti", "Honduras", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland",
    "Israel", "Italy", "Ivory Coast", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait",
    "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg",
    "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico",
    "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru",
    "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea", "North Macedonia", "Norway", "Oman",
    "Pakistan", "Palau", "Palestine State", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal",
    "Qatar", "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe",
    "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia",
    "South Africa", "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria",
    "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan",
    "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City",
    "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe",
    // All 50 US States
    "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "Florida", "Georgia",
    "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland",
    "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey",
    "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina",
    "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming",
    // Canadian Provinces
    "Ontario", "Quebec", "British Columbia", "Alberta", "Manitoba", "Saskatchewan", "Nova Scotia", "New Brunswick", "Newfoundland and Labrador", "Prince Edward Island",
    // Major world cities and capitals
    "New York", "London", "Paris", "Tokyo", "Beijing", "Moscow", "Berlin", "Madrid", "Rome", "Cairo", "Istanbul", "Delhi", "Mumbai", "Shanghai", "Los Angeles", "Chicago", "Toronto", "Sydney", "Melbourne", "Dubai", "Singapore", "Hong Kong", "Bangkok", "Seoul", "Mexico City", "Buenos Aires", "Sao Paulo", "Lagos", "Johannesburg", "Nairobi", "Riyadh", "Tehran", "Baghdad", "Jakarta", "Kuala Lumpur", "Manila", "Lima", "Santiago", "Bogota", "Caracas", "Havana", "Kingston", "Ottawa", "Washington D.C.", "Brasilia", "Canberra", "Wellington", "Pretoria", "Cape Town", "Abuja", "Addis Ababa", "Rabat", "Algiers", "Tripoli", "Tunis", "Damascus", "Amman", "Jerusalem", "Kuwait City", "Doha", "Muscat", "Abu Dhabi", "Ankara", "Athens", "Budapest", "Prague", "Vienna", "Warsaw", "Brussels", "Amsterdam", "Stockholm", "Oslo", "Copenhagen", "Helsinki", "Dublin", "Edinburgh", "Zurich", "Geneva", "Luxembourg", "Monaco", "San Marino", "Vatican City", "Reykjavik", "Tallinn", "Riga", "Vilnius", "Sofia", "Bucharest", "Belgrade", "Zagreb", "Ljubljana", "Bratislava", "Sarajevo", "Skopje", "Podgorica", "Tirana", "Chisinau", "Yerevan", "Tbilisi", "Baku", "Astana", "Ulaanbaatar", "Hanoi", "Vientiane", "Phnom Penh", "Bangui", "Kinshasa", "Kampala", "Kigali", "Harare", "Maputo", "Luanda", "Accra", "Dakar", "Bamako", "Ouagadougou", "Antananarivo", "Port Louis", "Victoria", "Port Moresby", "Suva", "Apia", "Nuku'alofa", "Funafuti", "Honiara", "Majuro", "Palikir", "Yaren", "Tarawa"
]));

// Create and style the suggestion box
const suggestionBox = document.createElement("div");
suggestionBox.style.position = "absolute";
suggestionBox.style.background = "#fff";
suggestionBox.style.border = "1px solid #b8b09c";
suggestionBox.style.borderRadius = "4px";
suggestionBox.style.boxShadow = "0 2px 8px rgba(120, 160, 150, 0.08)";
suggestionBox.style.zIndex = "1000";
suggestionBox.style.width = input.offsetWidth + "px";
suggestionBox.style.maxHeight = "180px";
suggestionBox.style.overflowY = "auto";
suggestionBox.style.display = "none";
document.body.appendChild(suggestionBox);

function updateSuggestionBox() {
    const value = input.value.trim().toLowerCase();
    const filtered = suggestionsList.filter(item => item.toLowerCase().startsWith(value) && value.length > 0);
    suggestionBox.innerHTML = "";
    if (filtered.length === 0) {
        suggestionBox.style.display = "none";
        return;
    }
    filtered.forEach(suggestion => {
        const div = document.createElement("div");
        div.textContent = suggestion;
        div.style.padding = "8px 12px";
        div.style.cursor = "pointer";
        div.style.fontSize = "16px";
        div.style.color = "#4e4637";
        div.addEventListener("mousedown", function(e) {
            e.preventDefault();
            input.value = suggestion;
            suggestionBox.style.display = "none";
        });
        div.addEventListener("mouseover", function() {
            div.style.background = "#e6e1d3";
        });
        div.addEventListener("mouseout", function() {
            div.style.background = "#fff";
        });
        suggestionBox.appendChild(div);
    });
    // Position the box below the input
    const rect = input.getBoundingClientRect();
    suggestionBox.style.left = rect.left + window.scrollX + "px";
    suggestionBox.style.top = rect.bottom + window.scrollY + "px";
    suggestionBox.style.width = rect.width + "px";
    suggestionBox.style.display = "block";
}

input.addEventListener("input", updateSuggestionBox);
input.addEventListener("focus", updateSuggestionBox);
input.addEventListener("blur", function() {
    setTimeout(() => suggestionBox.style.display = "none", 100);
});

let summaryLoadingInterval = null;
let detailsLoadingInterval = null;
let chartLoadingIntervals = {};

function startLoadingAnimation(element, baseText) {
    let dots = 0;
    element.innerHTML = `<em>${baseText}</em>`;
    return setInterval(() => {
        dots = (dots + 1) % 4;
        element.innerHTML = `<em>${baseText}${'.'.repeat(dots)}</em>`;
    }, 400);
}

function stopLoadingAnimation(interval, element, finalText = "") {
    if (interval) clearInterval(interval);
    if (finalText) element.innerHTML = finalText;
}

async function fetchOpenai() {
    const OPENAI_API_KEY =
    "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"

    if(!input.value) {
        output.textContent = "Please enter a message";
        return;
    }
    
    // Show animated loading in summary
    output.innerHTML = `<em>Loading summary</em>`;
    document.querySelector('.summary').classList.add('loading');
    if (summaryLoadingInterval) clearInterval(summaryLoadingInterval);
    summaryLoadingInterval = startLoadingAnimation(output, "Loading summary");
    showChartLoading();
    // Show animated loading in details
    document.getElementById("detailsSection").style.display = "block";
    showDetailsLoading();
    const detailsLoading = document.getElementById("detailsLoading");
    if (detailsLoadingInterval) clearInterval(detailsLoadingInterval);
    detailsLoadingInterval = startLoadingAnimation(detailsLoading, "Generating Information");

    const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
            model: "gpt-4.1-mini",
            input: [
                { role: "system", content: `You are a climate data assistant. When given a region, country, or area, respond in the following JSON format (no markdown, no explanation): {\n  \"weather\": \"<markdown about typical weather>\",\n  \"temperature\": \"<markdown about temperature over time>\",\n  \"sea_level\": \"<markdown about sea level rise projection>\",\n  \"emissions\": \"<markdown about emissions data>\",\n  \"impact\": \"<markdown about how climate change is affecting the area>\",\n  \"biodiversity_loss\": \"<markdown about biodiversity loss>\",\n  \"summary\": \"<markdown summary>\",\n  \"temperature_data\": {\"years\": [1990,2000,2010,2020,2030], \"values\": [0.2,0.4,0.6,1.0,1.3]},\n  \"sea_level_data\": {\"years\": [1990,2000,2010,2020,2030], \"values\": [0,2,5,9,13]},\n  \"emissions_data\": {\"years\": [1990,2000,2010,2020,2030], \"values\": [10,12,14,17,19]},\n  \"biodiversity_loss_data\": {\"years\": [1990,2000,2010,2020,2030], \"values\": [5,7,10,15,22]}\n}\nEach field should be detailed and markdown-formatted, using bullet points and sections (not just sentences). Use lists and subheadings where appropriate. Most information should be sourced from NASA, NOAA, and IPCC. Highlight all important key facts, statistics, and vocabulary words by wrapping them in <mark> tags—be generous, as if a student were taking notes and wanted to capture every critical data point, term, and takeaway. Only output valid JSON.` },
                { role: "user", content: input.value }
            ],
        }),
    });

    const data = await response.json();
    let json;
    try {
        // Try to find and parse the JSON in the response
        const text = data.output[0].content[0].text;
        json = JSON.parse(text.match(/\{[\s\S]*\}/)[0]);
    } catch (e) {
        document.getElementById("weatherDetail").textContent = "Sorry, could not parse data.";
        document.getElementById("temperatureDetail").textContent = "";
        document.getElementById("seaLevelDetail").textContent = "";
        document.getElementById("emissionsDetail").textContent = "";
        document.getElementById("impactDetail").textContent = "";
        output.textContent = "";
        hideDetailsSection();
        stopLoadingAnimation(summaryLoadingInterval, output);
        document.querySelector('.summary').classList.remove('loading');
        stopLoadingAnimation(detailsLoadingInterval, document.getElementById("detailsLoading"));
        hideChartLoading();
        return;
    }

    document.getElementById("detailsSection").style.display = "block";
    hideDetailsLoading();
    // Render details
    typeMarkdown(document.getElementById("weatherDetail"), json.weather);
    typeMarkdown(document.getElementById("temperatureDetail"), json.temperature);
    typeMarkdown(document.getElementById("seaLevelDetail"), json.sea_level);
    typeMarkdown(document.getElementById("emissionsDetail"), json.emissions);
    typeMarkdown(document.getElementById("impactDetail"), json.impact);
    // If you want to show the text for extreme events, add:
    // document.getElementById("extremeEventsDetail").innerHTML = window.marked ? marked.parse(json.extreme_events) : json.extreme_events;

    // Render summary
    // Only render the summary content, not a repeated heading
    document.querySelector('.summary').classList.remove('loading');
    typeMarkdown(output, json.summary);

    // Render charts with earthy tones
    renderChart("tempChart", "Temperature Rise (°C)", json.temperature_data.years, json.temperature_data.values, '#a0522d'); // brown
    renderChart("seaChart", "Sea Level Rise (cm)", json.sea_level_data.years, json.sea_level_data.values, '#4f6d7a'); // muted blue
    renderChart("emissionsChart", "CO₂ Emissions (GT)", json.emissions_data.years, json.emissions_data.values, '#7b8c3f'); // olive green
    renderChart("biodiversityChart", "Biodiversity Loss (Index)", json.biodiversity_loss_data.years, json.biodiversity_loss_data.values, '#e1ad01'); // muted orange-yellow
    hideChartLoading();
    stopLoadingAnimation(summaryLoadingInterval, output);
    stopLoadingAnimation(detailsLoadingInterval, document.getElementById("detailsLoading"));

    // Render sources
    let sourcesHtml = "";
    if (json.sources && Array.isArray(json.sources) && json.sources.length > 0) {
        sourcesHtml = '<ul>' + json.sources.map(src => {
            if (typeof src === 'object' && src.url && src.name) {
                return `<li><a href="${src.url}" target="_blank" rel="noopener">${src.name}</a>${src.info ? `: <span style='color:#555;'>${src.info}</span>` : ''}</li>`;
            } else {
                return `<li>${src}</li>`;
            }
        }).join('') + '</ul>';
    } else {
        sourcesHtml = `<ul>
            <li><a href="https://climate.nasa.gov/vital-signs/global-temperature/" target="_blank" rel="noopener">NASA Global Temperature</a>: <span style='color:#555;'>Global temperature data and trends</span></li>
            <li><a href="https://climate.nasa.gov/vital-signs/sea-level/" target="_blank" rel="noopener">NASA Sea Level</a>: <span style='color:#555;'>Sea level rise data and projections</span></li>
            <li><a href="https://www.climate.gov/maps-data" target="_blank" rel="noopener">NOAA Climate Data</a>: <span style='color:#555;'>Weather, emissions, and climate data</span></li>
            <li><a href="https://www.ipcc.ch/report/ar6/wg1/" target="_blank" rel="noopener">IPCC AR6 WG1</a>: <span style='color:#555;'>Scientific assessments and climate change impacts</span></li>
        </ul>`;
    }
    document.getElementById("sourcesContent").innerHTML = sourcesHtml;
}

function renderChart(canvasId, label, labels, data, color) {
  const ctx = document.getElementById(canvasId).getContext("2d");
    if (charts[canvasId]) {
        charts[canvasId].destroy();
    }
    charts[canvasId] = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: label,
        data: data,
        borderColor: color,
                backgroundColor: color + '22', // lighter earthy fill
        fill: true,
                tension: 0.4, // smooth curves
                pointBackgroundColor: color,
                pointBorderColor: '#fff',
                pointRadius: 5,
                pointHoverRadius: 8,
                pointStyle: 'circle',
                borderWidth: 3,
      }],
    },
    options: {
      responsive: true,
      plugins: {
                legend: {
                    display: true,
                    labels: {
                        color: '#234',
                        font: { size: 16, weight: 'bold' },
                        padding: 20,
                    }
                },
                tooltip: {
                    enabled: true,
                    backgroundColor: '#fff',
                    titleColor: color,
                    bodyColor: '#234',
                    borderColor: color,
                    borderWidth: 2,
                    titleFont: { size: 16, weight: 'bold' },
                    bodyFont: { size: 15 },
                    padding: 12,
                }
            },
            scales: {
                x: {
                    grid: {
                        color: '#e0e0e0',
                        lineWidth: 1.5,
                    },
                    ticks: {
                        color: '#234',
                        font: { size: 14 },
                    }
                },
                y: {
                    grid: {
                        color: '#e0e0e0',
                        lineWidth: 1.5,
                    },
                    ticks: {
                        color: '#234',
                        font: { size: 14 },
                    }
                }
            },
            layout: {
                padding: 20
            },
            animation: {
                duration: 1200,
                easing: 'easeOutQuart'
            }
    },
  });
}

button.addEventListener("click", fetchOpenai);

// Add a loading message element to the details section if it doesn't exist
function showDetailsLoading() {
    let loading = document.getElementById("detailsLoading");
    if (!loading) {
        loading = document.createElement("div");
        loading.id = "detailsLoading";
        loading.style.textAlign = "center";
        loading.style.fontStyle = "italic";
        loading.style.padding = "2em 0";
        loading.style.color = '#234';
        loading.style.background = '#e0f4f5';
        loading.style.fontSize = '1.1em';
        loading.style.border = 'none';
        loading.innerHTML = "<em>Generating Information...</em>";
        // Place inside the details-box
        const detailsBox = document.querySelector("#detailsSection .details-box");
        if (detailsBox) {
            detailsBox.prepend(loading);
        } else {
            document.getElementById("detailsSection").prepend(loading);
        }
    } else {
        loading.style.display = "block";
    }
    // Hide all detail cards
    document.querySelectorAll("#detailsSection .detail-card").forEach(card => card.style.display = "none");
}

function hideDetailsLoading() {
    const loading = document.getElementById("detailsLoading");
    if (loading) loading.style.display = "none";
    // Show all detail cards
    document.querySelectorAll("#detailsSection .detail-card").forEach(card => card.style.display = "block");
}

function hideDetailsSection() {
    document.getElementById("detailsSection").style.display = "none";
    const loading = document.getElementById("detailsLoading");
    if (loading) loading.style.display = "none";
    document.querySelectorAll("#detailsSection .detail-card").forEach(card => card.style.display = "none");
}

function showChartLoading() {
    const chartIds = ["tempChart", "seaChart", "emissionsChart", "biodiversityChart"];
    chartIds.forEach(id => {
        const canvas = document.getElementById(id);
        let loadingDiv = document.getElementById(id + "-loading");
        if (!loadingDiv) {
            loadingDiv = document.createElement("div");
            loadingDiv.id = id + "-loading";
            loadingDiv.style.position = "absolute";
            loadingDiv.style.top = "50%";
            loadingDiv.style.left = "50%";
            loadingDiv.style.transform = "translate(-50%, -50%)";
            loadingDiv.style.color = "#234";
            loadingDiv.style.fontSize = "1.1em";
            loadingDiv.style.fontStyle = "italic";
            loadingDiv.style.pointerEvents = "none";
            loadingDiv.style.zIndex = 2;
            loadingDiv.innerHTML = "<em>Generating chart</em>";
            canvas.parentElement.style.position = "relative";
            canvas.parentElement.appendChild(loadingDiv);
        } else {
            loadingDiv.style.display = "block";
        }
        if (chartLoadingIntervals[id]) clearInterval(chartLoadingIntervals[id]);
        chartLoadingIntervals[id] = setInterval(() => {
            let dots = (loadingDiv.dataset.dots ? parseInt(loadingDiv.dataset.dots) : 0) + 1;
            if (dots > 3) dots = 1;
            loadingDiv.dataset.dots = dots;
            loadingDiv.innerHTML = `<em>Generating chart${'.'.repeat(dots)}</em>`;
        }, 400);
    });
}

function hideChartLoading() {
    const chartIds = ["tempChart", "seaChart", "emissionsChart", "biodiversityChart"];
    chartIds.forEach(id => {
        let loadingDiv = document.getElementById(id + "-loading");
        if (loadingDiv) loadingDiv.style.display = "none";
        if (chartLoadingIntervals[id]) clearInterval(chartLoadingIntervals[id]);
    });
}

// Toggle sources box logic
const toggleBtn = document.getElementById("toggleSourcesBtn");
const sourcesBox = document.getElementById("sourcesBox");
toggleBtn.addEventListener("click", function() {
    if (sourcesBox.style.display === "none") {
        sourcesBox.style.display = "block";
        toggleBtn.textContent = "Hide Sources";
    } else {
        sourcesBox.style.display = "none";
        toggleBtn.textContent = "Show Sources";
    }
});

// Helper to animate typing of markdown content word by word
function typeMarkdown(target, markdown) {
    const words = markdown.split(/(\s+)/); // keep spaces
    let current = "";
    let i = 0;
    target.innerHTML = "";
    function typeNextWord() {
        if (i < words.length) {
            current += words[i];
            target.innerHTML = window.marked ? marked.parse(current) : current;
            i++;
            setTimeout(typeNextWord, 35); // adjust speed as needed
        }
    }
    typeNextWord();
}