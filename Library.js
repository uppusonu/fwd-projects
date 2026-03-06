
class Book {
constructor(id, title, author) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.next = null;
}
}


class LinkedList {

constructor() {
    this.head = null;
}

add(book) {
    if (!this.head) {
        this.head = book;
    } else {
        let temp = this.head;

        while (temp.next) {
            temp = temp.next;
        }

        temp.next = book;
    }
}

getAll() {

    let books = [];
    let temp = this.head;

    while (temp) {
        books.push(temp);
        temp = temp.next;
    }

    return books;
}
}


let bookList = new LinkedList();
let bookHash = {};
let recentStack = [];
let borrowQueue = [];


function addBook(id, title, author) {

let book = new Book(id, title, author);

bookList.add(book);
bookHash[id] = book;

}

addBook(101, "Java Programming", "James Gosling");
addBook(102, "Data Structures", "Mark Allen");
addBook(103, "Operating Systems", "Abraham Silberschatz");
addBook(104, "Computer Networks", "Andrew Tanenbaum");


function showAllBooks() {

let books = bookList.getAll();
displayBooks(books);

}

function searchBook() {

let id = document.getElementById("searchId").value;
let output = document.getElementById("output");

if (bookHash[id]) {

    output.innerHTML = formatBook(bookHash[id]);

    recentStack.push(bookHash[id]);

    showRecent();

} else {

    output.innerHTML = " Book Not Found";

}

}

function sortBooks() {

let books = bookList.getAll();

books.sort((a, b) => a.title.localeCompare(b.title));

displayBooks(books);

}

function borrowBook() {

let id = document.getElementById("borrowId").value;

if (bookHash[id]) {

borrowQueue.push(bookHash[id]);

showQueue();

alert("Book added to Borrow Queue");

}
else {

alert("Book Not Found");

}

}

function processBorrow() {

if (borrowQueue.length === 0) {

alert("No Borrow Requests");

return;

}

let book = borrowQueue.shift();

alert("Borrowed: " + book.title);

showQueue();

}

function displayBooks(books) {

let output = document.getElementById("output");

output.innerHTML = "";

books.forEach(book => {

output.innerHTML += formatBook(book);

});

}

function formatBook(book) {

return `
<div class="book">

<strong>ID:</strong> ${book.id}<br>

<strong>Title:</strong> ${book.title}<br>

<strong>Author:</strong> ${book.author}

</div>
`;

}

function showRecent() {

let recentDiv = document.getElementById("recent");

recentDiv.innerHTML = "";

for (let i = recentStack.length - 1; i >= 0; i--) {

recentDiv.innerHTML += formatBook(recentStack[i]);

}

}

function showQueue() {

let queueDiv = document.getElementById("queue");

queueDiv.innerHTML = "";

borrowQueue.forEach(book => {

queueDiv.innerHTML += formatBook(book);

});

}