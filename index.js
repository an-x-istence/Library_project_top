const myLibrary = [];
const table = document.querySelector("table");

function Book(title, pages, author, status) {
  // the constructor...
  this.title = title;
  this.pages = pages;
  this.author = author;
  this.status = status;
  this.info = function () {
    return `${this.title} by ${this.author}, ${this.pages} pages, ${this.status}`
  }
}

// let holes = new Book ("Holes", 159, "Hector V. Hopkins", "read")

// console.log(holes.info())

function addBookToLibrary(bookname, bookpages, bookauthor, readstatus) {
  // take params, create a book then store it in the array
  let newBook = new Book(bookname, bookpages, bookauthor, readstatus);
  newBook.id = crypto.randomUUID()
  myLibrary.push(newBook)
  console.log(myLibrary)
}

function displayBooks(arr) {
    arr.forEach(element => {
        let newRow = document.createElement("tr");
        let title = document.createElement("td")
        title.innerText = `${element.title}`
        let author = document.createElement("td")
        author.innerText = `${element.author}`
        let pages = document.createElement("td")
        pages.innerText = `${element.pages}`
        let status = document.createElement("td")
        status.innerText = `${element.status}`
        let identfication = document.createElement("td")
        identfication.innerText = `${element.id}`
        table.appendChild(newRow)
        newRow.appendChild(title)
        newRow.appendChild(author)
        newRow.appendChild(pages)
        newRow.appendChild(status)
        newRow.appendChild(identfication)
    });
}