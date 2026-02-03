myLibrary = [];

function Book(title, author, pages, read){
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

Book.prototype.toggleRead = function(){
    this.read = !this.read;
    
}

function addBookToLibrary(title, author, pages, read){
    myLibrary.push(new Book(title,author,pages,read));
}


function setToggle(e){
    const newTheme = e.target.className.includes("light") ? "dark" : "light";
    e.target.className = "read-toggle " + newTheme;

    const newText = newTheme == "light" ? "Mark Read" : "Mark Unread";
    e.target.textContent = newText;  
    const bookCard = e.target.closest(".card");
    toggleBookRead(bookCard.dataset.bookId);
}

function toggleBookRead(bookId){
    console.log(bookId);
    const book = myLibrary.find(book => book.id ===bookId);
    if(book){
        book.toggleRead();
        update();
    }
}


function addNewBook(book){
    const cards = document.querySelector(".cards");
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.bookId = book.id;
    card.innerHTML =
            `<div class="book-title">${book.title}</div>
            <div class="book-author">Author: ${book.author}</div>
            <div class="book-pages">Pages: ${book.pages}</div>
            <div class="book-read">${book.read ? 'Read' : 'Not Read'}</div>
            <div class="buttons-interaction">
                <button class="read-toggle ${book.read ? 'dark' : 'light'}">${book.read ? 'Mark Unread' : 'Mark Read'}</button>
                <button class="remove">Remove</button>
            </div>`;
    cards.appendChild(card);
}

function displayBooks(){
    myLibrary.forEach(book => {
        addNewBook(book);

    });
    
    const readButton = document.querySelectorAll(".read-toggle");

    readButton.forEach((button) => {
        button.addEventListener("click", setToggle)
    });

    const removeButton = document.querySelectorAll(".remove");

    removeButton.forEach((button) => {
        button.addEventListener("click", (e) => {
        const bookCard = e.target.closest(".card");
        removeCard(bookCard.dataset.bookId);
    })
});

}

function removeCard(id){
    const toDelete = myLibrary.find(book => book.id === id);
    let index = myLibrary.indexOf(toDelete);

    myLibrary.splice(index, 1);
    update();
}

function update(){
    const cards = document.querySelector(".cards");
    cards.innerHTML = ``;
    displayBooks();
}

const dialog = document.querySelector("dialog");
const showButton = document.querySelector(".add-book");
const cancelButton = document.querySelector(".cancel");
const buttonSubmit = document.querySelector("#form-id");


buttonSubmit.addEventListener("submit", (event) => {
    event.preventDefault();

    const title_name = document.querySelector("#form_title").value;
    const author_name = document.querySelector("#form_author").value;
    const pages = document.querySelector("#form_pages").value;
    const read = document.querySelector("#form_read").checked;

    addBookToLibrary(title_name, author_name, pages, read);
    update();

    dialog.close();
    buttonSubmit.reset();
})

showButton.addEventListener("click", () => {
    dialog.showModal();
});

cancelButton.addEventListener("click", () => {
    dialog.close();
})

addBookToLibrary("Livro 1", "Autor 1", 200, false);
addBookToLibrary("Livro 2", "Autor 2", 400, true);
addBookToLibrary("Livro 3", "Autor 3", 320, true);
addBookToLibrary("Livro 4", "Autor 4", 531, false);
displayBooks();