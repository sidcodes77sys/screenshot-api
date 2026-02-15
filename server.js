const express = require('express');
const puppeteer = require('puppeteer');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Rate limiting (adjust based on your pricing tiers)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests, please try again later or upgrade your plan'
});

app.use('/api/', limiter);

// Simple API key validation (replace with proper auth later)
const validateApiKey = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  
  if (!apiKey) {
    return res.status(401).json({ error: 'API key required' });
  }
  
  // TODO: Validate against database
  // For now, just check if it exists
  if (apiKey.length < 20) {
    return res.status(401).json({ error: 'Invalid API key' });
  }
  
  next();
};

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Main screenshot endpoint
app.post('/api/screenshot', validateApiKey, async (req, res) => {
  const { 
    url, 
    width = 1920, 
    height = 1080, 
    fullPage = false,
    format = 'png',
    quality = 80,
    delay = 0
  } = req.body;

  // Validation
  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return res.status(400).json({ error: 'URL must start with http:// or https://' });
  }

  let browser;
  
  try {
    // Launch browser
    browser = await puppeteer.launch({
      headless: 'new',
      executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || '/usr/bin/chromium',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--disable-software-rasterizer',
        '--disable-extensions'
      ]
    });

    const page = await browser.newPage();
    
    // Set viewport
    await page.setViewport({ width: parseInt(width), height: parseInt(height) });
    
    // Navigate to URL with timeout
    await page.goto(url, { 
      waitUntil: 'networkidle2',
      timeout: 30000 
    });

    // Optional delay to let animations complete
    if (delay > 0) {
      await page.waitForTimeout(Math.min(delay, 5000)); // Max 5 seconds
    }

    // Take screenshot
    const screenshotOptions = {
      type: format,
      fullPage: fullPage,
      encoding: 'base64'
    };

    if (format === 'jpeg' || format === 'jpg') {
      screenshotOptions.quality = parseInt(quality);
    }

    const screenshot = await page.screenshot(screenshotOptions);

    await browser.close();

    // Return base64 encoded image
    res.json({
      success: true,
      image: `data:image/${format};base64,${screenshot}`,
      metadata: {
        url,
        width,
        height,
        format,
        fullPage,
        timestamp: new Date().toISOString()
      }
    });

  } catch (error) {
    if (browser) {
      await browser.close();
    }

    console.error('Screenshot error:', error);
    
    res.status(500).json({ 
      error: 'Failed to capture screenshot',
      message: error.message 
    });
  }
});

// PDF generation endpoint
app.post('/api/pdf', validateApiKey, async (req, res) => {
  const { 
    url,
    format = 'A4',
    landscape = false
  } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  let browser;

  try {
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });

    const pdf = await page.pdf({
      format,
      landscape,
      printBackground: true,
      encoding: 'base64'
    });

    await browser.close();

    res.json({
      success: true,
      pdf: `data:application/pdf;base64,${pdf}`,
      metadata: {
        url,
        format,
        landscape,
        timestamp: new Date().toISOString()
      }
    });

  } catch (error) {
    if (browser) {
      await browser.close();
    }

    res.status(500).json({ 
      error: 'Failed to generate PDF',
      message: error.message 
    });
  }
});

// Batch screenshot endpoint (premium feature)
app.post('/api/batch', validateApiKey, async (req, res) => {
  const { urls } = req.body;

  if (!urls || !Array.isArray(urls) || urls.length === 0) {
    return res.status(400).json({ error: 'URLs array is required' });
  }

  if (urls.length > 10) {
    return res.status(400).json({ error: 'Maximum 10 URLs per batch request' });
  }

  const results = [];
  let browser;

  try {
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    for (const url of urls) {
      try {
        const page = await browser.newPage();
        await page.setViewport({ width: 1920, height: 1080 });
        await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
        
        const screenshot = await page.screenshot({ 
          type: 'png',
          encoding: 'base64',
          fullPage: false
        });

        await page.close();

        results.push({
          url,
          success: true,
          image: `data:image/png;base64,${screenshot}`
        });

      } catch (error) {
        results.push({
          url,
          success: false,
          error: error.message
        });
      }
    }

    await browser.close();

    res.json({
      success: true,
      results,
      total: urls.length,
      successful: results.filter(r => r.success).length
    });

  } catch (error) {
    if (browser) {
      await browser.close();
    }

    res.status(500).json({ 
      error: 'Batch processing failed',
      message: error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`Screenshot API running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});
