const loadPost = () => {
    const url = "https://jsonplaceholder.typicode.com/posts";
    fetch(url)
    .then(res => res.json())
    .then(data => displayData(data))
}

const displayData = data => {
    const contentContainer = document.getElementById ('content-container')
    contentContainer.innerHTML = "";

    data.forEach(data => {
        const li = document.createElement('li');
        li.innerText = data.title;
        contentContainer.appendChild(li);
    })
}