const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

// Load .env.local
const envPath = path.resolve(process.cwd(), '.env.local');
const result = dotenv.config({ path: envPath });

if (result.error) {
    console.error('Error loading .env.local:', result.error);
} else {
    console.log('.env.local loaded successfully');
}

const requiredKeys = [
    'DATABASE_URL',
    'GEMINI_API_KEY',
    'UPLOADTHING_TOKEN',
    'NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY',
    'CLERK_SECRET_KEY'
];

console.log('Verifying environment variables...');
requiredKeys.forEach(key => {
    if (process.env[key]) {
        console.log(`✅ ${key} is set`);
    } else {
        console.log(`❌ ${key} is MISSING`);
    }
});
