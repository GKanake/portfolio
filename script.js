// ==========================================
// Mobile Menu Toggle
// ==========================================
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  mainNav.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    mainNav.classList.remove('active');
  });
});

// Header scroll effect
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  lastScroll = currentScroll;
});

// ==========================================
// Reveal on Scroll Animations
// ==========================================
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ==========================================
// Portfolio Filtering
// ==========================================
const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active state
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    portfolioItems.forEach(item => {
      if (filter === 'all') {
        item.style.display = '';
      } else {
        const categories = item.dataset.category.split(',');
        if (categories.includes(filter)) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      }
    });
  });
});

// ==========================================
// Portfolio Data
// ==========================================
const portfolioItemsData = [
  {
    id: 'network-analysis',
    category: 'webmaps',
    title: 'Network Analysis: Shortest Walking Distance Route Map, Nairobi',
    embed: 'https://gkanake.github.io/Route-Network-Analysis/',
    description: 'Network Analysis: Shortest walking distance route Map, Nairobi',
    link: 'https://gkanake.github.io/Route-Network-Analysis/'
  },
  {
    id: '3d-population-density',
    category: 'webmaps',
    title: 'Interactive WebMap: 3D Interactive Population Density Map, Kenya',
    embed: 'https://gkanake.github.io/3D-Interactive-Population-Density-Map/',
    description: 'Interactive WebMap: 3D Interactive Population Density Map, Kenya',
    link: 'https://gkanake.github.io/3D-Interactive-Population-Density-Map/'
  },
  {
    id: 'kenya-dggs-comparison',
    category: 'gis',
    title: 'Kenya Terrain Elevation Across OGC Discrete Global Grid Systems (DGGS)',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1796342433/kenya_dgggs_jenks6_comparison_fxm64j.jpg',
    description: 'Comparison of ISEA9R, IVEA9R, RTEA9R, rHEALPix, and H3 DGGS grids using Copernicus 30m DEM (Natural Breaks)',
    link: '#'
  },
  {
    id: 'lulc-classification-2015-2025',
    category: 'gis',
    title: 'Multi-Temporal Land Use / Land Cover Classification (2015–2025)',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1796342156/LULC_Classification_Maps_jhatqu.png',
    description: 'Decadal LULC change detection and area statistics (2015, 2020, and 2025) in UTM Zone 36N',
    link: '#'
  },
  {
    id: 'kenya-slope-gradient',
    category: 'gis',
    title: 'Terrain Analysis: Kenya Slope Gradient Map',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1796342151/map_slope_ymkxt1.png',
    description: 'Nationwide slope angle analysis (in degrees) derived from Copernicus 30m DEM in UTM Zone 37N',
    link: '#'
  },
  {
    id: 'olmo-earth',
    category: 'gis',
    title: 'Olmo Earth Machine Learning - Wetland Delineation, June 2026',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1786305889/Graphical_abstract_u7245i.png',
    description: 'Olmo Earth Machine Learning - Wetland Delineation, June 2026',
    link: '#'
  },
  {
    id: 'rainfall-analysis',
    category: 'gis',
    title: '40 Year Hourly Rainfall Intensity Analysis, June 2026',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1786305876/00_combined_analysis_hce31p.png',
    description: '40 Year Hourly Rainfall Intensity Analysis, June 2026',
    link: '#'
  },
  {
    id: 'ndvi-monitoring',
    category: 'gis',
    title: 'Automating NDVI-Based Crop Health Monitoring, November 2025',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1786305908/Flowchart_hegzhd.png',
    description: 'Automating NDVI-Based Crop Health Monitoring, November 2025',
    link: '#'
  },
  {
    id: 'sdgs-report',
    category: 'gis',
    title: 'Next Einstein Forum (NEF): SDGs Progress Report 2024, Kenya',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1786305910/output_SDGs_Tagged_sno9ab.png',
    description: 'Next Einstein Forum (NEF): SDGs Progress Report 2024, Kenya',
    link: '#'
  },
  {
    id: 'modis-visualization',
    category: 'gis',
    title: 'MODIS Data Visualization 2023, Kenya',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1786305938/combined_MDIS_grid_2560_zwowtu.png',
    description: 'MODIS Data Visualization 2023, Kenya',
    link: '#'
  },
  {
    id: 'route-survey-isinya-kihunguro',
    category: 'mapping',
    title: 'Route Survey Map: Isinya to Kihunguro Corridor (~75 km)',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1796342159/Route_3_Map_layout_t4v95w.png',
    description: 'Engineering route survey with chainages (0+000 to 74+927), bridges, overpasses, and major junctions',
    link: '#'
  },
  {
    id: 'animated-wind-flow-kenya',
    category: 'mapping',
    title: 'Animated Wind Flow Over Kenya (ERA5 10m Winds)',
    image: 'wind_flow_kenya_hi.gif',
    description: 'Streamline visualization of Copernicus ERA5 10m wind speeds and circulation patterns across Kenya',
    link: '#'
  },
  {
    id: 'nairobi-3d-buildings',
    category: 'mapping',
    title: 'Spatial Art: Nairobi 3D Buildings',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1786305976/output_3d_NRB_buildings_hkerna.png',
    description: 'Spatial Art: Nairobi 3D Buildings',
    link: '#'
  },
  {
    id: 'kenya-land-cover',
    category: 'mapping',
    title: '3D Land Use Land Cover 2023, Kenya',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1786305894/resized_3d_kenya_land_cover_final_with_author_b7wthf.png',
    description: '3D Land Use Land Cover 2023, Kenya',
    link: '#'
  },
  {
    id: 'tithonia-distribution',
    category: 'mapping',
    title: 'Tithonia Diversifolia Distribution Map. Nyeri Central, Kenya',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1786307613/output_Coordinates_Map_rjwmvh.png',
    description: 'Tithonia Diversifolia Distribution Map. Nyeri Central, Kenya',
    link: '#'
  },
  {
    id: 'kenya-precip-temp',
    category: 'mapping',
    title: 'Bivariate Mapping: Precipitation and Temperature, Kenya',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1786305892/resized_KE_Temp_PPT_2560_nzof5m.png',
    description: 'Bivariate Mapping: Precipitation and Temperature, Kenya',
    link: '#'
  },
  {
    id: 'lreb-report',
    category: 'mapping',
    title: 'A Decade of Lake Region Economic Bloc (LREB) Report, 2024',
    image: 'LREB_All_animation_1920.gif',
    description: 'A Decade of Lake Region Economic Bloc (LREB) Report, 2024',
    link: '#'
  },
  {
    id: 'ruko-waters',
    category: 'mapping',
    title: 'The Changing Waters of Ruko Conservancy (2017-2024)',
    image: 'Ruko_outputs_PP1.gif',
    description: 'The Changing Waters of Ruko Conservancy (2017-2024)',
    link: '#'
  },
  {
    id: 'road-obstruction',
    category: 'mapping',
    title: 'Monitoring Vegetation Induced Road Obstruction Using GIS',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1786305909/WebMap_l7b6hz.png',
    description: 'Monitoring Vegetation Induced Road Obstruction Using GIS',
    link: '#'
  },
  {
    id: 'schools-analysis',
    category: 'mapping',
    title: 'Spatial Analysis: Secondary Schools Service Reach in Dagoretti North',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1786305897/Spatial-Analysis-Schools_Serving_Area_z1ggou.png',
    description: 'Spatial Analysis: Secondary Schools Service Reach in Dagoretti North',
    link: '#'
  },
  {
    id: 'cad-land-subdivision',
    category: 'mapping',
    title: 'CAD: 7 Acres Land Subdivision in Civil 3D',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1786305878/CAD_Land_Subdivision_b2jlqm.png',
    description: 'CAD: 7 Acres Land Subdivision in Civil 3D',
    link: '#'
  },
  {
    id: 'olenguruone-road',
    category: 'mapping',
    title: 'Engineering Survey: Olenguruone Road Mapping & Parcel Digitization',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1786305920/Topographic_Survey_lvxefl.png',
    description: 'Engineering Survey: Olenguruone Road Mapping & Parcel Digitization',
    link: '#'
  },
  {
    id: 'cad-rim',
    category: 'mapping',
    title: 'CAD RIM Digitization',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1786305939/CAD_RIM_Digitization_srohnj.png',
    description: 'CAD RIM Digitization',
    link: '#'
  },
  {
    id: 'sar-flood',
    category: 'mapping',
    title: 'SAR RADAR Data Analysis: Flooded Areas in Tana Delta',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1786305885/RADAR_data_luxcoo.png',
    description: 'SAR RADAR Data Analysis: Flooded Areas in Tana Delta',
    link: '#'
  },
  {
    id: 'sar-preprocessing',
    category: 'mapping',
    title: 'ESA SNAP Model Builder: Sentinel-1 SAR Pre-processing',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1786305874/RADAR_data_Preprocessing_prszqu.png',
    description: 'ESA SNAP Model Builder: Sentinel-1 SAR Pre-processing',
    link: '#'
  },
  {
    id: 'geoprocessing',
    category: 'mapping',
    title: 'Geoprocessing Automation with ArcMap Model Builder',
    image: 'https://res.cloudinary.com/dh6o0qfv3/image/upload/v1786305895/Geoprocessing-Automation_ibxw5g.png',
    description: 'Geoprocessing Automation with ArcMap Model Builder',
    link: '#'
  }
];

// Render portfolio items
const portfolioGrid = document.getElementById('portfolioGrid');
const portfolioDebug = document.getElementById('portfolioDebug');
if (portfolioDebug) portfolioDebug.remove();

// Placeholder shown if an image file is missing (404)
const PLACEHOLDER_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500">
    <rect width="100%" height="100%" fill="#1a2235"/>
    <text x="50%" y="50%" fill="#00d4ff" font-family="sans-serif" font-size="28" text-anchor="middle">Image not found</text>
  </svg>`
);

portfolioItemsData.forEach((item, index) => {
  const portfolioItem = document.createElement('div');
  portfolioItem.className = 'portfolio-item reveal reveal-delay-' + Math.min(5, index + 1);
  portfolioItem.dataset.category = item.category;

  if (item.embed) {
    // Live webmap embed: iframe is interactive, so no link wrapper / zoom overlay
    portfolioItem.innerHTML = `
      <div class="portfolio-image portfolio-embed">
       <iframe src="${item.embed}" title="${item.title}" loading="lazy" allowfullscreen></iframe>
      </div>
      <div class="portfolio-info">
        <h3><a href="${item.link}" target="_blank" rel="noopener">${item.title}</a></h3>
        <span class="category">${item.category}</span>
      </div>
    `;
  } else {
    // Link the whole card to the project when a real URL exists
    const cardTag = item.link && item.link !== '#'
      ? `<a href="${item.link}" target="_blank" rel="noopener" class="portfolio-link">`
      : '<div class="portfolio-link">';
    const cardClose = cardTag.startsWith('<a') ? '</a>' : '</div>';

    portfolioItem.innerHTML = `
      ${cardTag}
      <div class="portfolio-image">
        <img src="${item.image}" alt="${item.title}" loading="${index < 4 ? 'eager' : 'lazy'}" onerror="this.onerror=null;this.src=PLACEHOLDER_IMG;">
        <div class="portfolio-overlay">
          <p>${item.description}</p>
          <span class="zoom-icon"><i class="fas fa-expand"></i></span>
        </div>
      </div>
      <div class="portfolio-info">
        <h3>${item.title}</h3>
        <span class="category">${item.category}</span>
      </div>
      ${cardClose}
    `;
  }
  portfolioGrid.appendChild(portfolioItem);

  // Observe dynamically added reveal elements (they were rendered after
  // the initial querySelectorAll, so the observer never saw them)
  revealObserver.observe(portfolioItem);
});

// ==========================================
// Lightbox for Portfolio Images
// ==========================================
function initLightbox() {
  const portfolioImages = document.querySelectorAll('.portfolio-item img');
  const modal = document.createElement('div');
  modal.className = 'lightbox-modal';
  modal.innerHTML = `
    <div class="lightbox-content">
      <span class="lightbox-close">&times;</span>
      <img src="" alt="Portfolio image" id="lightboxImg">
      <div class="lightbox-caption"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const lightboxModal = document.querySelector('.lightbox-modal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.querySelector('.lightbox-caption');
  const lightboxClose = document.querySelector('.lightbox-close');

  let currentIndex = 0;

  portfolioImages.forEach((img, index) => {
    img.addEventListener('click', () => {
      currentIndex = index;
      lightboxImg.src = img.src;
      lightboxCaption.textContent = img.alt;
      lightboxModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  lightboxClose.addEventListener('click', () => {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  });

  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) {
      lightboxModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // Keyboard navigation for lightbox
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      lightboxModal.classList.remove('active');
      document.body.style.overflow = '';
    }
    if (e.key === 'ArrowRight' && lightboxModal.classList.contains('active')) {
      currentIndex = (currentIndex + 1) % portfolioImages.length;
      lightboxImg.src = portfolioImages[currentIndex].src;
      lightboxCaption.textContent = portfolioImages[currentIndex].alt;
    }
    if (e.key === 'ArrowLeft' && lightboxModal.classList.contains('active')) {
      currentIndex = (currentIndex - 1 + portfolioImages.length) % portfolioImages.length;
      lightboxImg.src = portfolioImages[currentIndex].src;
      lightboxCaption.textContent = portfolioImages[currentIndex].alt;
    }
  });
}

initLightbox();

// ==========================================
// Contact Form Handling
// ==========================================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    subject: document.getElementById('subject').value,
    message: document.getElementById('message').value
  };

  // Simulate form submission
  const submitBtn = contactForm.querySelector('.submit-btn');
  const originalText = submitBtn.textContent;

  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;

  setTimeout(() => {
    alert('Message sent successfully! I will get back to you soon.');
    contactForm.reset();
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }, 1500);
});

// ==========================================
// Smooth Scrolling
// ==========================================
document.querySelectorAll('a[href*="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});
