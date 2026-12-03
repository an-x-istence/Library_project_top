let myLibrary = [];
const table = document.querySelector("table");
const userAdd = document.querySelector(".add-book")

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
    let newRow = document.createElement("tr");
    newRow.setAttribute("data-index-number", `${newBook.id}`)
    let title = document.createElement("td")
    title.innerText = `${newBook.title}`
    let author = document.createElement("td")
    author.innerText = `${newBook.author}`
    let pages = document.createElement("td")
    pages.innerText = `${newBook.pages}`
    let status = document.createElement("td")
    status.innerText = `${newBook.status}`
    let identfication = document.createElement("td")
    identfication.innerText = `${newBook.id}`
    let removeRow = document.createElement("td")
    let remover = document.createElement("button")
    remover.innerText = "Delete row from library"
    removeRow.appendChild(remover)
    remover.addEventListener("click", () => {
        newRow.remove();
        myLibrary = myLibrary.filter((item) => item.id !== newBook.id)
    })
    table.appendChild(newRow)
    newRow.appendChild(title)
    newRow.appendChild(author)
    newRow.appendChild(pages)
    newRow.appendChild(status)
    newRow.appendChild(identfication)
    newRow.appendChild(removeRow)
    // displayBooks(myLibrary)
  
}

// function displayBooks(arr) {
//     arr.forEach(element => {
//         let newRow = document.createElement("tr");
//         let title = document.createElement("td")
//         title.innerText = `${element.title}`
//         let author = document.createElement("td")
//         author.innerText = `${element.author}`
//         let pages = document.createElement("td")
//         pages.innerText = `${element.pages}`
//         let status = document.createElement("td")
//         status.innerText = `${element.status}`
//         let identfication = document.createElement("td")
//         identfication.innerText = `${element.id}`
//         table.appendChild(newRow)
//         newRow.appendChild(title)
//         newRow.appendChild(author)
//         newRow.appendChild(pages)
//         newRow.appendChild(status)
//         newRow.appendChild(identfication)
//     });
// }

userAdd.addEventListener("click", () => {
    let bookname = prompt("Please enter the book's title");
    let bookauthor = prompt("Please enter the name of the book's author");
    let bookpages = prompt ("Please enter the number of pages the book has");
    let readstatus = prompt ("If you have read the book, enter 'read', if not enter 'not read yet'");
    addBookToLibrary(bookname, bookpages, bookauthor, readstatus);
})
