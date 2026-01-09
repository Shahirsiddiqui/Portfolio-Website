const { chromium } = require('playwright');

async function testPortfolio() {
  console.log('Starting browser test...');
  
  const browser = await chromium.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  
  // Collect console messages
  const consoleMessages = [];
  const consoleErrors = [];
  
  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    } else {
      consoleMessages.push(`[${msg.type()}] ${msg.text()}`);
    }
  });
  
  page.on('pageerror', error => {
    consoleErrors.push(`Page Error: ${error.message}`);
  });

  try {
    // Navigate to the website
    console.log('Navigating to http://localhost:5173...');
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle', timeout: 30000 });
    
    // Wait for the page to load
    await page.waitForTimeout(3000);
    
    // Check page title
    const title = await page.title();
    console.log(`Page title: ${title}`);
    
    // Check if main elements exist
    const navbar = await page.$('nav');
    const hero = await page.$('#home');
    const about = await page.$('#about');
    const skills = await page.$('#skills');
    const education = await page.$('#education');
    const projects = await page.$('#projects');
    const contact = await page.$('#contact');
    
    console.log('\\n=== Element Check ===');
    console.log(`Navbar: ${navbar ? '✓ Found' : '✗ Not Found'}`);
    console.log(`Hero section: ${hero ? '✓ Found' : '✗ Not Found'}`);
    console.log(`About section: ${about ? '✓ Found' : '✗ Not Found'}`);
    console.log(`Skills section: ${skills ? '✓ Found' : '✗ Not Found'}`);
    console.log(`Education section: ${education ? '✓ Found' : '✗ Not Found'}`);
    console.log(`Projects section: ${projects ? '✓ Found' : '✗ Not Found'}`);
    console.log(`Contact section: ${contact ? '✓ Found' : '✗ Not Found'}`);
    
    // Check for name
    const nameText = await page.textContent('body');
    if (nameText.includes('Shaheer Ahmed Siddiqui')) {
      console.log('✓ Name found on page');
    }
    
    // Print console errors
    if (consoleErrors.length > 0) {
      console.log('\\n=== Console Errors ===');
      consoleErrors.forEach(err => console.log(`Error: ${err}`));
    } else {
      console.log('\\n✓ No console errors detected');
    }
    
    console.log('\\n=== Test Complete ===');
    console.log('Portfolio website loaded successfully!');
    
  } catch (error) {
    console.error('Test failed:', error.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

testPortfolio();
