function task1() {
    return new Promise(resolve => setTimeout(() => { console.log("Task 1 done"); resolve(); }, Math.random() * 1000));
}
function task2() {
    return new Promise(resolve => setTimeout(() => { console.log("Task 2 done"); resolve(); }, Math.random() * 1000));
}
function task3() {
    return new Promise(resolve => setTimeout(() => { console.log("Task 3 done"); resolve(); }, Math.random() * 1000));
}

const start = Date.now();
task1()
    .then(() => task2())
    .then(() => task3())
    .then(() => console.log(`Total time: ${Date.now() - start}ms`));