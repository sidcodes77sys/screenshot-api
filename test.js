const axios = require('axios');

const API_URL = 'http://localhost:3000';
const TEST_API_KEY = 'test_key_12345678901234567890'; // Replace with real key

async function testAPI() {
  console.log('🧪 Testing Screenshot API\n');

  // Test 1: Health Check
  try {
    console.log('1️⃣ Testing health endpoint...');
    const health = await axios.get(`${API_URL}/health`);
    console.log('✅ Health check passed:', health.data);
  } catch (error) {
    console.log('❌ Health check failed:', error.message);
  }

  // Test 2: Basic Screenshot
  try {
    console.log('\n2️⃣ Testing basic screenshot...');
    const response = await axios.post(
      `${API_URL}/api/screenshot`,
      {
        url: 'https://example.com',
        width: 1280,
        height: 720,
        format: 'png'
      },
      {
        headers: {
          'x-api-key': TEST_API_KEY,
          'Content-Type': 'application/json'
        }
      }
    );
    console.log('✅ Screenshot captured successfully');
    console.log('   Image size:', response.data.image.length, 'bytes');
  } catch (error) {
    console.log('❌ Screenshot failed:', error.response?.data || error.message);
  }

  // Test 3: Full Page Screenshot
  try {
    console.log('\n3️⃣ Testing full page screenshot...');
    const response = await axios.post(
      `${API_URL}/api/screenshot`,
      {
        url: 'https://example.com',
        fullPage: true,
        format: 'jpeg',
        quality: 80
      },
      {
        headers: {
          'x-api-key': TEST_API_KEY,
          'Content-Type': 'application/json'
        }
      }
    );
    console.log('✅ Full page screenshot captured');
  } catch (error) {
    console.log('❌ Full page failed:', error.response?.data || error.message);
  }

  // Test 4: PDF Generation
  try {
    console.log('\n4️⃣ Testing PDF generation...');
    const response = await axios.post(
      `${API_URL}/api/pdf`,
      {
        url: 'https://example.com',
        format: 'A4',
        landscape: false
      },
      {
        headers: {
          'x-api-key': TEST_API_KEY,
          'Content-Type': 'application/json'
        }
      }
    );
    console.log('✅ PDF generated successfully');
  } catch (error) {
    console.log('❌ PDF generation failed:', error.response?.data || error.message);
  }

  // Test 5: No API Key
  try {
    console.log('\n5️⃣ Testing without API key (should fail)...');
    await axios.post(
      `${API_URL}/api/screenshot`,
      { url: 'https://example.com' }
    );
    console.log('❌ Should have failed without API key');
  } catch (error) {
    console.log('✅ Correctly rejected request without API key');
  }

  console.log('\n✨ All tests completed!\n');
}

// Run tests
testAPI().catch(console.error);
