/**
 * Mobile Responsive Testing Checklist
 * Run these checks in Chrome DevTools (F12 > Toggle Device Toolbar)
 */

export const MOBILE_TESTING_CHECKLIST = {
  devices: [
    {
      name: 'iPhone SE (2022)',
      width: 375,
      height: 667,
      dpr: 2,
      description: 'Smallest modern iPhone',
    },
    {
      name: 'iPhone 14',
      width: 390,
      height: 844,
      dpr: 3,
      description: 'Standard iPhone',
    },
    {
      name: 'iPhone 14 Pro Max',
      width: 430,
      height: 932,
      dpr: 3,
      description: 'Large iPhone',
    },
    {
      name: 'Samsung Galaxy S22',
      width: 360,
      height: 800,
      dpr: 2.5,
      description: 'Standard Android',
    },
    {
      name: 'Samsung Galaxy S22 Ultra',
      width: 440,
      height: 915,
      dpr: 3.5,
      description: 'Large Android',
    },
    {
      name: 'iPad (10.2")',
      width: 768,
      height: 1024,
      dpr: 2,
      description: 'Standard tablet',
    },
    {
      name: 'iPad Pro (11")',
      width: 834,
      height: 1194,
      dpr: 2,
      description: 'Large tablet',
    },
  ],

  visualChecks: {
    hero: [
      { check: 'Image loads and displays at top', selector: '.home-hero-art' },
      { check: 'Title is readable and not truncated', selector: '.home-hero-copy h1' },
      { check: 'Both buttons stack vertically', selector: '.home-hero-actions' },
      { check: 'No horizontal scroll', selector: 'body' },
      { check: 'Location text visible and correct', selector: '.home-location' },
    ],

    navigation: [
      { check: 'Header height optimized (70px)', selector: '.nav-inner' },
      { check: 'Logo visible and not distorted', selector: '.brand img' },
      { check: 'Mobile menu icon appears', selector: '.mobile-menu' },
      { check: 'No text overflow in brand name', selector: '.brand-name' },
    ],

    benefits: [
      { check: 'Benefits display as 2×2 grid on mobile', selector: '.home-benefits' },
      { check: 'Icons centered and visible', selector: '.home-benefit svg' },
      { check: 'Text readable and not cut off', selector: '.home-benefit span' },
      { check: 'Proper spacing between items', selector: '.home-benefits' },
    ],

    specialties: [
      { check: 'Each specialty takes full width', selector: '.home-specialty' },
      { check: 'Image covers card properly', selector: '.home-specialty-art' },
      { check: 'Text readable with gradient overlay', selector: '.home-specialty-content' },
      { check: 'CTA link is tappable (44px min)', selector: '.home-specialty .text-link' },
    ],

    conditions: [
      { check: 'Condition cards are 160px height', selector: '.home-condition' },
      { check: 'Image fills card properly', selector: '.home-condition img' },
      { check: 'Text visible on image (gradient)', selector: '.home-condition-body' },
      { check: 'Icon is small and centered', selector: '.home-condition-icon' },
      { check: 'Title and description readable', selector: '.home-condition h3, .home-condition p' },
    ],

    cta: [
      { check: 'CTA button is full-width', selector: '.home-cta .button' },
      { check: 'Minimum height 48px for touch', selector: '.button' },
      { check: 'Proper padding around icon', selector: '.home-cta-icon' },
      { check: 'Text is centered and readable', selector: '.home-cta h2, .home-cta p' },
    ],

    footer: [
      { check: 'Footer is single column', selector: '.footer-grid' },
      { check: 'Links are properly spaced', selector: '.footer-links' },
      { check: 'Text is readable (not too small)', selector: '.footer p' },
    ],
  },

  accessibilityChecks: {
    keyboard: [
      'Tab through all interactive elements',
      'Focus outline is visible (3px gold)',
      'Focus order makes logical sense',
      'No keyboard traps (can always escape)',
      'Links and buttons are reachable',
    ],

    screenReader: [
      'All images have descriptive alt text',
      'Headings have proper hierarchy (h1, h2, h3)',
      'Links have descriptive text (not "click here")',
      'Form labels are associated with inputs',
      'ARIA labels used where appropriate',
    ],

    colorContrast: [
      'Text vs background: minimum 4.5:1',
      'UI components vs background: minimum 3:1',
      'Color not the only way to convey info',
      'Icons have enough weight/visibility',
    ],

    motion: [
      'Animations respect prefers-reduced-motion',
      'No auto-playing videos with sound',
      'No rapid flashing (3 times/second)',
    ],

    darkMode: [
      'Dark mode version renders properly',
      'Text remains readable in dark mode',
      'Images have proper contrast',
      'CTA buttons visible in dark mode',
    ],
  },

  performanceChecks: {
    lighthouse: [
      'Performance score >= 85',
      'Accessibility score >= 90',
      'Best Practices score >= 90',
      'SEO score >= 90',
    ],

    coreWebVitals: [
      'LCP (Largest Contentful Paint) < 2.5s',
      'FID (First Input Delay) < 100ms',
      'CLS (Cumulative Layout Shift) < 0.1',
      'FCP (First Contentful Paint) < 1.8s',
      'TTFB (Time to First Byte) < 600ms',
    ],

    networkConditions: [
      'Test on "Slow 4G" throttling',
      'Test on "Fast 3G" throttling',
      'Test on offline (Service Worker)',
      'Test on 2G (if applicable)',
    ],

    imagePerformance: [
      'All images are WebP format',
      'Hero image: < 150KB',
      'Card images: < 100KB each',
      'Quality set to 85 (medical imagery)',
      'Responsive sizes attribute applied',
    ],
  },

  responsiveBreakpoints: {
    mobile: {
      range: '< 768px',
      focused: '375px',
      tests: [
        'Single column layouts',
        'Full-width buttons',
        'Stacked navigation',
        'Touch-friendly spacing',
      ],
    },

    tablet: {
      range: '768px - 1023px',
      focused: '800px',
      tests: [
        '2-column specialties',
        '2-column conditions',
        'Wider hero with image',
        'Optimized typography sizing',
      ],
    },

    desktop: {
      range: '1024px - 1440px',
      focused: '1200px',
      tests: [
        '3-column specialties',
        '3×2 conditions grid',
        'Horizontal navigation',
        'Full design system rendering',
      ],
    },

    largeDesktop: {
      range: '> 1440px',
      focused: '1920px',
      tests: [
        'Max width container (1240px)',
        'Proper spacing around content',
        'No text line length > 80 chars',
      ],
    },
  },

  orientationTests: {
    portraitPhone: {
      description: 'Standard phone orientation',
      widthRange: '360-430px',
      heightRange: '800-1000px',
    },

    landscapePhone: {
      description: 'Phone in landscape',
      widthRange: '800-1000px',
      heightRange: '360-430px',
      checks: [
        'Hero section height optimized',
        'No excessive vertical scroll needed',
        'CTA buttons still accessible',
      ],
    },

    tabletPortrait: {
      description: 'Tablet vertical',
      widthRange: '750-800px',
      checks: [
        '2-column layouts work well',
        'Hero still prominent',
      ],
    },

    tabletLandscape: {
      description: 'Tablet horizontal',
      widthRange: '1000-1200px',
      checks: [
        '3-column layouts start to work',
        'Full-width mode still available',
      ],
    },
  },

  touchInteractionTests: {
    buttonTaps: [
      'Primary CTA (Appointment) - Easy to tap',
      'Secondary CTA (Discover) - Easy to tap',
      'Text links - 44×44px minimum',
      'Mobile menu - 44×44px hamburger icon',
    ],

    scrollBehavior: [
      'Smooth scroll enabled',
      'No jank/stutter while scrolling',
      'Images load while scrolling',
      'Bottom sheet (if implemented) works smoothly',
    ],

    swiping: [
      'Swipe between condition cards (if carousel)',
      'No accidental navigation',
      'Swipe indicators visible',
    ],

    focusManagement: [
      'Focus moves to open dialogs',
      'Focus returns to trigger element when closed',
      'No focus traps',
    ],
  },

  localizationTests: {
    french: [
      'Hero title displays correctly',
      'All button text in French',
      'RTL handling not needed',
      'Text overflow check on longer French words',
    ],

    arabic: [
      'RTL layout works correctly',
      'Arabic text displays properly',
      'Hero switches layout direction',
      'All buttons show in Arabic',
      'No text clipping in RTL mode',
    ],
  },

  quickChecklist: [
    '□ No horizontal scroll on 375px',
    '□ All buttons are 48px+ height',
    '□ Images load quickly (< 3s)',
    '□ Text is readable (16px+ on mobile)',
    '□ CTA visible in hero without scroll',
    '□ Focus outline visible when tabbing',
    '□ Screen reader announces content properly',
    '□ Dark mode looks good',
    '□ Landscape mode is usable',
    '□ No jank on scroll or interaction',
    '□ Lighthouse score >= 85 (mobile)',
    '□ Core Web Vitals all green',
  ],
};

// Usage in testing:
// 1. Open Chrome DevTools (F12)
// 2. Toggle device toolbar (Ctrl+Shift+M)
// 3. Test each device in MOBILE_TESTING_CHECKLIST.devices
// 4. Work through each section systematically
// 5. Document results with screenshots
