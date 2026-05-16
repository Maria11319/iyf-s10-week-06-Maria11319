async function fetchUser(id) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if (!response.ok) {
            return { id: 0, name: "Default User", email: "default@email.com" };
        }
        return await response.json();
    } catch (error) {
        return { id: 0, name: "Default User", email: "default@email.com" };
    }
}

fetchUser(999).then(user => console.log("User:", user));
fetchUser(1).then(user => console.log("User:", user));