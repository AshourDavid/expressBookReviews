const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

// Get the book list available in the shop
public_users.get('/',function (req, res) {
 
  return res.status(200).json(books);
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn',function (req, res) {
    let isbn = req.params.isbn;
    if(isbn){
        let isbnInt = parseInt(isbn);
        if(isbnInt && isbnInt <= 10 && isbnInt >= 1){
            return res.status(200).json({isbnInt: books[isbnInt]});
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
        let filteredBooksEntries = booksEntries.filter(([key,value]) => {
            return value.author === trimAuthor;
        });
       let booksObject = Object.fromEntries(filteredBooksEntries);
       return res.status(200).json(booksObject);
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
        let filteredBooksEntries = booksEntries.filter(([key,value]) => {
            return value.title === trimTitle;
        });
       let booksObject = Object.fromEntries(filteredBooksEntries);
       return res.status(200).json(booksObject);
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
