const newBook = document.createElement("button");
const mylib = document.createElement("p");
const container =  document.querySelector(".header-container");
const dialog = document.querySelector("dialog")
const bookform = document.querySelector("#book-form")
const close = document.querySelector(".close");
  const titleInput = document.querySelector("#title");
  const authorInput = document.querySelector("#author");
  const pagesinput = document.querySelector("#pages");
const submit = document.querySelector(".submit");

class Book{
  constructor(title, author, pages, isread){
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isread = isread;
    this.id = crypto.randomUUID();
  }
}
  
  class Library{
    constructor(){
    this.myLibrary = [];
    }


  addBookToLibrary(title, author, pages, isread){
    let user = new Book(title, author, pages, isread);
    this.myLibrary.push(user);
    return user;
  }

  removebook(bookId) {
const index = this.myLibrary.findIndex(book => book.id === bookId);
if(index > -1){
  this.myLibrary.splice(index, 1);
  displaybooks();
}
}
  }

  const lib = new Library();

  function handletitleinput(){


       if (!titleInput.value.trim()) {
    titleInput.setCustomValidity("Please enter the name of the book!");
    titleInput.reportValidity();
  } else {
    titleInput.setCustomValidity("");
  };
  };

function handleauthorinput(){

  if(!authorInput.value.trim()){
    authorInput.setCustomValidity("please enter an authors name");
    authorInput.reportValidity();
  }else{
    authorInput.setCustomValidity("");
  }
};

function handlepageinput(){
  if(!pagesinput.value.trim()){
    pagesinput.setCustomValidity("please enter the amount of pages");
    pagesinput.reportValidity();
  } else {
    pagesinput.setCustomValidity("");
  }
}

authorInput.addEventListener("input", handleauthorinput);
titleInput.addEventListener("input", handletitleinput);
pagesinput.addEventListener("input", handlepageinput);

bookform.addEventListener("submit", (event) => {

  event.preventDefault();
  handletitleinput();
  handleauthorinput();
  handlepageinput();

   if (!titleInput.checkValidity()) {
    titleInput.reportValidity();
    return;
  }

  if(!authorInput.checkValidity()){
    authorInput.reportValidity();
    return;
  }

  if(!pagesinput.checkValidity()){
    pagesinput.reportValidity();
    return;
  }

  const title = document.querySelector("#title").value.trim();
  const author =  document.querySelector("#author").value.trim();
  const pages = document.querySelector("#pages").value.trim();
  const isread = document.querySelector("#read").checked;

  lib.addBookToLibrary(title, author, pages, isread);

  displaybooks();

  bookform.reset();

  dialog.close();
});


function displaybooks() {
 const bookcontainer = document.querySelector(".book-container");

bookcontainer.innerHTML = "";

lib.myLibrary.forEach((book) => {
  const card = document.createElement('div');
  const title =  document.createElement("p");
  const author = document.createElement("p");
  const pages =  document.createElement("p");
  const btncontainer =  document.createElement("div");
  const removebtn = document.createElement("button");
  const readbtn  =  document.createElement("button");

    card.classList.add('card');
    card.dataset.bookId = book.id;

    btncontainer.classList.add("btncontainer");
    removebtn.classList.add("removebtn");
    removebtn.dataset.bookId = book.id;

    removebtn.addEventListener("click", () => {
    lib.removebook(book.id);
});


    readbtn.classList.add("readbtn");
    title.classList.add("title")

    removebtn.textContent = "Remove";
    readbtn.textContent = "Read"
    author.textContent = book.author;
    title.textContent = `"${book.title}"`;
    pages.textContent = `${book.pages} pages`

    if(book.isread){
      readbtn.textContent = "Read";
      readbtn.classList.add("readbtn");
    }else{
      readbtn.textContent = "Not read"
       readbtn.classList.remove("readbtn");
       readbtn.classList.add("notreadbtn");
    }


    readbtn.addEventListener("click", () => {
      book.isread = !book.isread;

      if(readbtn.textContent === "Read"){
      readbtn.textContent = "Not read";
      readbtn.classList.add("notreadbtn");
      readbtn.classList.remove("readbtn")
    }else{
      readbtn.textContent = "Read";
      readbtn.classList.remove("notreadbtn");
      readbtn.classList.add("readbtn")
    }
    })


  
    bookcontainer.appendChild(card);
    card.appendChild(title);
    card.appendChild(author);
    card.appendChild(pages);
    btncontainer.appendChild(readbtn);
    btncontainer.appendChild(removebtn);
    card.appendChild(btncontainer);

})
}

newBook.textContent = "New Book";
newBook.classList.add("newbook")
container.appendChild(newBook);

mylib.textContent = "My Library";
mylib.classList.add("mylib");
container.appendChild(mylib)

newBook.addEventListener("click", () => {
  dialog.showModal()
});


close.addEventListener("click", () => {
  dialog.close();
} )
