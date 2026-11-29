const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
    let {username ,password} = req.body;
    let usernameTrimmed = username.trim();
    let passwordTrimmed = password.trim();
    if(!usernameTrimmed ||  !passwordTrimmed){
        return res.status(404).json({message: "username and password must be provided"});
    }   
    if(users.includes(usernameTrimmed)){
        return res.status(403).json({message: "username already exists"});
    }
    users.push({username: usernameTrimmed,password: passwordTrimmed});
    return res.status(200).json({message: "you registered successfully. you can login now"});

});

// Get the book list available in the shop
public_users.get('/',function (req, res) {
   let gettingBooks = new Promise((resolve,reject) => {

        setTimeout(() => {
            resolve(books);
        }, 2000);
    });
    gettingBooks.then((data) => res.status(200).json(data))
    .catch((err) => {res.status(500).json({message: "Couldn't fetch books"})});
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn',function (req, res) {

    let isbn = req.params.isbn;
    if(isbn){
        let isbnInt = parseInt(isbn);
        if(isbnInt && isbnInt <= 10 && isbnInt >= 1){
            let getBook = new Promise((resolve,reject) => {
                setTimeout(()=> {
                    resolve({isbnInt: books[isbnInt]});
                }, 2000);
            });
            getBook.then(data => res.status(200).json(data))
            .catch(data => res.status(500).json({message: "couldn't fetch the book"}));
          
        }else{
            return res.status(403).json({message: "isbn must be a valid integer between 1 and 10"});
        }
    }else{
        return res.status(404).json({message: "isbn must be provided"});
    }
 });

// Get book details based on author
public_users.get('/author/:author',function (req, res) {
    let author = req.params.author;
    if(author){ 
        let trimAuthor = author.trim();
        let booksEntries = Object.entries(books);
        let getBook = new Promise((resolve, reject) => {
            setTimeout(() => {
                let filteredBooksEntries = booksEntries.filter(([key,value]) => {
                    return value.author === trimAuthor;
                });
               let booksObject = Object.fromEntries(filteredBooksEntries);
               resolve(booksObject);
            }, 2000);
        });
        getBook.then(data => res.status(200).json(data))
        .catch(err => res.status(500).json({message: "couldn't fetch the book"}));
        
            // the function will return undefined but the request is open until response
      
    }else{
        return res.status(404).json({message: "author must be provided"});
    }
});

// Get all books based on title
public_users.get('/title/:title',function (req, res) {
    let title = req.params.title;
    if(title){ 
        let trimTitle = title.trim();
        let booksEntries = Object.entries(books);

        let getBook = new Promise((resolve,reject) => {
            let filteredBooksEntries = booksEntries.filter(([key,value]) => {
                return value.title === trimTitle;
            });
           let booksObject = Object.fromEntries(filteredBooksEntries);
            setTimeout(() => {
                resolve(booksObject);
            }, 2000);   
        });
        getBook
        .then(data => res.status(200).json(data))
        .catch(err => res.status(500).json(err));
        // function will return undefined but the request is still open until the response is sent

       
    }else{
        return res.status(404).json({message: "title must be provided"});
    }
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
    let isbn = req.params.isbn;
    if(isbn){
        let isbnInt = parseInt(isbn);
        if(isbnInt && isbnInt <= 10 && isbnInt >= 1){

            return res.status(200).json({"reviews" : books[isbnInt].reviews});
        }else{
            return res.status(403).json({message: "isbn must be a valid integer between 1 and 10"});
        }
    }else{
        return res.status(404).json({message: "isbn must be provided"});
    }
});

module.exports.general = public_users;
