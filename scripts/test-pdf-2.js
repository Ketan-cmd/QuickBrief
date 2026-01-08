async function test() {
    const pdfLib = require('pdf-parse');
    console.log("Keys:", Object.keys(pdfLib));
    const func = pdfLib.PDFParse; // It seemed to be in the keys

    // If func is undefined, try default?
    const actualFunc = func || pdfLib.default || pdfLib;

    console.log("Selected function type:", typeof actualFunc);

    try {
        await actualFunc(Buffer.from("dummy"));
    } catch (e) {
        console.log("Execution result:", e.message);
    }
}
test();
