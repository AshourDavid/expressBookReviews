const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

const isValid = (username)=>{ //returns boolean
//write code to check is the username is valid
}

const authenticatedUser = (username,password)=>{ //returns boolean
//write code to check if username and password match the one we have in records.
}

//only registered users can login
regd_users.post("/login", (req,res) => {
    let {username ,password} = req.body;
    let usernameTrimmed = username.trim();
    let passwordTrimmed = password.trim();
    if(!usernameTrimmed ||  !passwordTrimmed){
        return res.status(404).json({message: "username and password must be provided"});
    }
    let loginStatus = users.some((value) => {
        return (value.username === usernameTrimmed && value.password === passwordTrimmed);
    });
    if(loginStatus){
       let accessToken = jwt.sign({
           "username": usernameTrimmed
        }, "tokensecretkey");
        req.session.authorization = {
            "accessToken": accessToken,
            "username": usernameTrimmed
        }; 
        return res.status(200).json({message: "You logged in successfully"});
    }else{
        return res.status(403).json({message: "Wrong credentials"});
    }
});

// Add a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
    let isbn = req.params.isbn;
    let {review} = req.body;
    if(!review){
        return res.status(404).json({message: "review must be provided"});
    }
    let reviewTrimmed = review.trim();
    if(!reviewTrimmed){
        return res.status(404).json({message: "filled review must be supplied"});
    }

    if(isbn){
        let isbnInt = parseInt(isbn);
        if(isbnInt && isbnInt <= 10 && isbnInt >= 1){
          
            books[isbnInt].reviews[req.session.authorization.username] =   reviewTrimmed;
            return res.status(200).json({message: "review created/updated successfully"});
        }else{
            return res.status(403).json({message: "isbn must be a valid integer between 1 and 10"});
        }
    }else{
        return res.status(404).json({message: "isbn must be provided"});
    }
});
regd_users.delete("/auth/review/:isbn", (req,res) => {
    let isbn = req.params.isbn;
 

    if(isbn){
        let isbnInt = parseInt(isbn);
        if(isbnInt && isbnInt <= 10 && isbnInt >= 1){
          
          delete  books[isbnInt].reviews[req.session.authorization.username] ;
            return res.status(200).json({message: "review deleted successfully"});
        }else{
            return res.status(403).json({message: "isbn must be a valid integer between 1 and 10"});
        }
    }else{
        return res.status(404).json({message: "isbn must be provided"});
    }
});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
