/**
 * Comprehensive Test Suite for Personal AI Chatbot
 * This test file validates the chatbot application
 */

const fs = require('fs');
const path = require('path');

// Test Results
const results = {
  passed: 0,
  failed: 0,
  warnings: 0,
  tests: []
};

// Helper function to log test results
function test(name, callback) {
  try {
    const result = callback();
    if (result.status === 'pass') {
      results.passed++;
      results.tests.push({ name, status: 'PASS', message: result.message });
      console.log(`✓ PASS: ${name}`);
      if (result.message) console.log(`  ${result.message}`);
    } else if (result.status === 'warn') {
      results.warnings++;
      results.tests.push({ name, status: 'WARN', message: result.message });
      console.log(`⚠ WARN: ${name}`);
      console.log(`  ${result.message}`);
    } else {
      results.failed++;
      results.tests.push({ name, status: 'FAIL', message: result.message });
      console.log(`✗ FAIL: ${name}`);
      console.log(`  ${result.message}`);
    }
  } catch (error) {
    results.failed++;
    results.tests.push({ name, status: 'FAIL', message: error.message });
    console.log(`✗ FAIL: ${name}`);
    console.log(`  Error: ${error.message}`);
  }
}

console.log('=================================================');
console.log('  Personal AI Chatbot - Test Suite');
console.log('=================================================\n');

// Test 1: Check if all required files exist
test('Required files exist', () => {
  const requiredFiles = ['index.html', 'script.js', 'style.css', 'gemini-chatbot-logo.svg'];
  const missing = requiredFiles.filter(file => !fs.existsSync(file));

  if (missing.length === 0) {
    return { status: 'pass', message: `All required files found: ${requiredFiles.join(', ')}` };
  }
  return { status: 'fail', message: `Missing files: ${missing.join(', ')}` };
});

// Test 2: Check assets folder and logo
test('Assets folder structure', () => {
  if (!fs.existsSync('assets')) {
    return { status: 'fail', message: 'Assets folder does not exist' };
  }
  if (!fs.existsSync('assets/gemini-chatbot-logo.svg')) {
    return { status: 'fail', message: 'Logo not found in assets folder' };
  }
  return { status: 'pass', message: 'Assets folder properly configured with logo' };
});

// Test 3: Validate HTML structure
test('HTML structure validation', () => {
  const html = fs.readFileSync('index.html', 'utf8');

  const checks = [
    { pattern: /<html[^>]*lang=["']en["']/, description: 'HTML lang attribute' },
    { pattern: /<meta[^>]*charset=["']UTF-8["']/, description: 'UTF-8 charset' },
    { pattern: /<meta[^>]*viewport/, description: 'Viewport meta tag' },
    { pattern: /<link[^>]*stylesheet/, description: 'CSS stylesheet link' },
    { pattern: /<script[^>]*src=["']script\.js["']/, description: 'JavaScript script tag' }
  ];

  const failed = checks.filter(check => !check.pattern.test(html));

  if (failed.length === 0) {
    return { status: 'pass', message: 'HTML structure is valid' };
  }
  return { status: 'fail', message: `Missing: ${failed.map(f => f.description).join(', ')}` };
});

// Test 4: Check CSS imports and structure
test('CSS file validation', () => {
  const css = fs.readFileSync('style.css', 'utf8');

  if (!css.includes('@import url')) {
    return { status: 'warn', message: 'No external font imports found' };
  }
  if (!css.includes(':root')) {
    return { status: 'fail', message: 'CSS custom properties not defined' };
  }
  if (!css.includes('.light-theme')) {
    return { status: 'warn', message: 'Light theme styles not found' };
  }

  return { status: 'pass', message: 'CSS structure is valid' };
});

// Test 5: Check JavaScript API configuration
test('API configuration check', () => {
  const js = fs.readFileSync('script.js', 'utf8');

  const apiKeyMatch = js.match(/const\s+API_KEY\s*=\s*["'](.*)["']/);

  if (!apiKeyMatch) {
    return { status: 'fail', message: 'API_KEY constant not found' };
  }

  if (apiKeyMatch[1] === '') {
    return { status: 'warn', message: 'API_KEY is empty - application will not work without a valid Gemini API key' };
  }

  return { status: 'pass', message: 'API_KEY is configured' };
});

// Test 6: Check for required JavaScript functions
test('JavaScript core functions', () => {
  const js = fs.readFileSync('script.js', 'utf8');

  const requiredFunctions = [
    'createMsgElement',
    'scrollToBottom',
    'typingEffect',
    'generateResponse',
    'handleFormSubmit'
  ];

  const missing = requiredFunctions.filter(func => !js.includes(`const ${func}`) && !js.includes(`function ${func}`));

  if (missing.length === 0) {
    return { status: 'pass', message: `All core functions present: ${requiredFunctions.join(', ')}` };
  }
  return { status: 'fail', message: `Missing functions: ${missing.join(', ')}` };
});

// Test 7: Check event listeners
test('Event listeners registration', () => {
  const js = fs.readFileSync('script.js', 'utf8');

  const listeners = [
    'addEventListener("submit"',
    'addEventListener("click"',
    'addEventListener("change"'
  ];

  const missing = listeners.filter(listener => !js.includes(listener));

  if (missing.length === 0) {
    return { status: 'pass', message: 'All event listeners are registered' };
  }
  return { status: 'warn', message: `Some event listeners might be missing` };
});

// Test 8: Security checks
test('Security vulnerabilities check', () => {
  const js = fs.readFileSync('script.js', 'utf8');
  const html = fs.readFileSync('index.html', 'utf8');

  const issues = [];

  // Check for eval usage
  if (js.includes('eval(')) {
    issues.push('Dangerous eval() usage detected');
  }

  // Check for proper text content handling
  if (!js.includes('textContent')) {
    issues.push('Missing textContent usage - potential XSS risk');
  }

  // Check API URL uses HTTPS
  if (js.includes('http://generativelanguage.googleapis.com')) {
    issues.push('API URL should use HTTPS');
  }

  if (issues.length === 0) {
    return { status: 'pass', message: 'No obvious security vulnerabilities detected' };
  }
  return { status: 'warn', message: issues.join(', ') };
});

// Test 9: Check file upload configuration
test('File upload configuration', () => {
  const html = fs.readFileSync('index.html', 'utf8');

  const fileInputMatch = html.match(/<input[^>]*type=["']file["'][^>]*>/);

  if (!fileInputMatch) {
    return { status: 'fail', message: 'File input element not found' };
  }

  const acceptAttr = fileInputMatch[0].match(/accept=["']([^"']+)["']/);

  if (acceptAttr) {
    return { status: 'pass', message: `File types allowed: ${acceptAttr[1]}` };
  }
  return { status: 'warn', message: 'No file type restrictions set' };
});

// Test 10: Theme toggle functionality
test('Theme toggle functionality', () => {
  const js = fs.readFileSync('script.js', 'utf8');

  if (!js.includes('light-theme')) {
    return { status: 'fail', message: 'Theme toggle not implemented' };
  }

  if (!js.includes('localStorage')) {
    return { status: 'warn', message: 'Theme preference not persisted to localStorage' };
  }

  return { status: 'pass', message: 'Theme toggle with localStorage persistence found' };
});

// Test 11: Chat history management
test('Chat history management', () => {
  const js = fs.readFileSync('script.js', 'utf8');

  if (!js.includes('chatHistory')) {
    return { status: 'fail', message: 'Chat history not managed' };
  }

  if (!js.includes('delete-chats-btn')) {
    return { status: 'warn', message: 'Clear chat button not found' };
  }

  return { status: 'pass', message: 'Chat history management implemented' };
});

// Test 12: Responsive design
test('Responsive design implementation', () => {
  const css = fs.readFileSync('style.css', 'utf8');

  if (!css.includes('@media')) {
    return { status: 'fail', message: 'No media queries found - not responsive' };
  }

  const mediaQuery = css.match(/@media[^{]*\(max-width:\s*(\d+)px\)/);

  if (mediaQuery) {
    return { status: 'pass', message: `Responsive breakpoint at ${mediaQuery[1]}px` };
  }
  return { status: 'warn', message: 'Media queries found but breakpoints unclear' };
});

// Test 13: External dependencies
test('External dependencies check', () => {
  const html = fs.readFileSync('index.html', 'utf8');

  const externalLinks = [
    { url: 'fonts.googleapis.com', description: 'Google Fonts' },
    { url: 'Material+Symbols', description: 'Material Icons' }
  ];

  const missing = externalLinks.filter(link => !html.includes(link.url));

  if (missing.length === 0) {
    return { status: 'pass', message: 'All external dependencies referenced' };
  }
  return { status: 'warn', message: `Missing: ${missing.map(m => m.description).join(', ')}` };
});

// Test 14: DOM element selectors
test('DOM element selectors validation', () => {
  const js = fs.readFileSync('script.js', 'utf8');
  const html = fs.readFileSync('index.html', 'utf8');

  const selectors = [
    '.container',
    '.chats-container',
    '.prompt-form',
    '.prompt-input',
    '#file-input',
    '#theme-toggle-btn',
    '#delete-chats-btn'
  ];

  const jsHasSelector = selectors.every(sel => js.includes(`"${sel}"`) || js.includes(`'${sel}'`));
  const htmlHasElements = selectors.every(sel => {
    const className = sel.replace('.', '').replace('#', '');
    return html.includes(`class="${className}"`) || html.includes(`id="${className}"`);
  });

  if (jsHasSelector && htmlHasElements) {
    return { status: 'pass', message: 'All DOM selectors are valid' };
  }
  return { status: 'warn', message: 'Some selectors might not match HTML elements' };
});

// Test 15: Error handling
test('Error handling implementation', () => {
  const js = fs.readFileSync('script.js', 'utf8');

  if (!js.includes('try') || !js.includes('catch')) {
    return { status: 'fail', message: 'No try-catch error handling found' };
  }

  if (!js.includes('error.message')) {
    return { status: 'warn', message: 'Error messages might not be displayed to user' };
  }

  return { status: 'pass', message: 'Error handling implemented with user feedback' };
});

console.log('\n=================================================');
console.log('  Test Results Summary');
console.log('=================================================');
console.log(`Total Tests: ${results.tests.length}`);
console.log(`✓ Passed: ${results.passed}`);
console.log(`⚠ Warnings: ${results.warnings}`);
console.log(`✗ Failed: ${results.failed}`);
console.log('=================================================\n');

// Save results to JSON
fs.writeFileSync('test-results.json', JSON.stringify(results, null, 2));
console.log('Detailed results saved to: test-results.json\n');

// Exit with appropriate code
process.exit(results.failed > 0 ? 1 : 0);
