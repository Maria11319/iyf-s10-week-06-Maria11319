// Original callback version
function oldWay() {
    setTimeout(() => {
        console.log("Old: Step 1");
        setTimeout(() => {
            console.log("Old: Step 2");
        }, 1000);
    }, 1000);
}

// Rewritten with async/await
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function newWay() {
    await delay(1000);
    console.log("New: Step 1");
    await delay(1000);
    console.log("New: Step 2");
}

newWay();