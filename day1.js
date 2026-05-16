function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function test() {
    console.log("Starting...");
    await delay(2000);
    console.log("This prints after 2 seconds");
}
test();