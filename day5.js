async function fetchAll() {
    const urls = [
        "https://jsonplaceholder.typicode.com/users/1",
        "https://jsonplaceholder.typicode.com/posts/1",
        "https://jsonplaceholder.typicode.com/todos/1"
    ];

    const promises = urls.map(url => fetch(url).then(r => r.json()));
    const results = await Promise.allSettled(promises);

    results.forEach((result, index) => {
        if (result.status === "fulfilled") {
            console.log(`Result ${index + 1}:`, result.value);
        } else {
            console.log(`Result ${index + 1} failed:`, result.reason);
        }
    });
}

fetchAll();