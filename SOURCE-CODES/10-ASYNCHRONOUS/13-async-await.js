// Eski Tarzda yapılışı
document.querySelector("#button").addEventListener("click", () => {
    fetch("https://jsonplaceholder.typicode.com/comments/1")
    .then((res) => {
        return res.json();
    })
    .then((post) => {
        console.log(post.id);
        fetch(`https://jsonplaceholder.typicode.com/comments?postId=${post.id}`)
        .then((res) => {
            return res.json();
        })
        .then((comments) => {
            console.log(comments);
        })
        .catch((err) => {
            console.log(err);
        });
    })
    .catch((err) => {
        console.log(err);
    });
});

// ----------------------------------------------------------------------------
// Async Await ile yapılışı
document.querySelector("#button").addEventListener("click", async () => {
    const responsePost = await fetch("https://jsonplaceholder.typicode.com/comments/1");
    const post = await responsePost.json();
    const responseComments = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${post.id}`);
    const comments = await responseComments.json();
    console.log(comments);
});
// ----------------------------------------------------------------------------
// Async Await ile daha kısa yapılışı
document.querySelector("#button").addEventListener("click", async () => {
    const post = await (await fetch("https://jsonplaceholder.typicode.com/comments/1")).json();
    const comments = await (await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${post.id}`)).json();
    console.log(post, comments);
});