// callback
function getSortedPosts(callback) {
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response => response.json())
    .then(data => {
        const sorted = data.sort((a, b) => b.title.length - a.title.length);
        callback(sorted);
    });
}

function getSortedComments(callback) {
    fetch('https://jsonplaceholder.typicode.com/comments')
    .then(response => response.json())
    .then(data => {
        const sorted = data.sort((a, b) => a.name.localeCompare(b.name));
        callback(sorted);
    });
}


// promice
function getFilteredUsers() {
    return fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(users => users.map(({ id, name, username, email, phone }) => ({
        id, name, username, email, phone
    })));
}

function getFilteredTodos() {
    return fetch('https://jsonplaceholder.typicode.com/todos')
    .then(response => response.json())
    .then(todos => todos.filter(todo => todo.completed == false));
}


// as/aw
async function getSortedPostsAsync() {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await response.json();
    return posts.sort((a, b) => b.title.length - a.title.length);
}

async function getSortedCommentsAsync() {
    const response = await fetch('https://jsonplaceholder.typicode.com/comments');
    const comments = await response.json();
    return comments.sort((a, b) => a.name.localeCompare(b.name));
}

async function getFilteredUsersAsync() {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await response.json();
    return users.map(({ id, name, username, email, phone }) => ({
    id, name, username, email, phone
    }));
}

async function getIncompleteTodosAsync() {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos');
    const todos = await response.json();
    return todos.filter(todo => !todo.completed);
}


getSortedPosts(console.log);
getSortedComments(console.log);

getFilteredUsers().then(console.log);
getFilteredTodos().then(console.log);

(async () => {
    console.log(await getSortedPostsAsync());
    console.log(await getSortedCommentsAsync());
    console.log(await getFilteredUsersAsync());
    console.log(await getIncompleteTodosAsync());
})();