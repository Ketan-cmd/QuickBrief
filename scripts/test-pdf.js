const fs = require('fs');

async function test() {
    console.log("Testing parsing...");
    const pdf = require('pdf-parse');
    // Create a dummy buffer (not a real PDF, will fail parsing but we want to see IF it tries to parse)
    const dummyBuffer = Buffer.from('dummy pdf content');

    try {
        if (typeof pdf === 'function') {
            console.log("Calling pdf()...");
            await pdf(dummyBuffer);
        } else {
            console.log("pdf is not a function.");
            if (pdf.default && typeof pdf.default === 'function') {
                console.log("Calling pdf.default()...");
                await pdf.default(dummyBuffer);
            }
        }
    } catch (e) {
        console.log("Error calling function:", e.message);
    }
}

test();
