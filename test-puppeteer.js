import pkg from 'puppeteer';
const puppeteer = pkg;

console.log('Testing Puppeteer...\n');

(async () => {
    try {
        console.log('Launching browser...');
        const browser = await puppeteer.launch({
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        console.log('✅ Browser launched successfully!');
        
        console.log('Creating new page...');
        const page = await browser.newPage();
        console.log('✅ Page created!');
        
        console.log('Navigating to Google...');
        await page.goto('https://www.google.com', { waitUntil: 'networkidle2', timeout: 10000 });
        console.log('✅ Navigation successful!');
        
        await browser.close();
        console.log('\n✅ Puppeteer test passed! Everything works.\n');
        process.exit(0);
    } catch (error) {
        console.error('\n❌ Puppeteer test failed:');
        console.error('Error:', error.message);
        console.error('\nThis might be why WhatsApp Web.js is not working.');
        process.exit(1);
    }
})();

