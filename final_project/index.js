const express = require('express');
const jwt = require('jsonwebtoken');
const session = require('express-session')
const customer_routes = require('./router/auth_users.js').authenticated;
const genl_routes = require('./router/general.js').general;

const app = express();

app.use(express.json());
app.set('json spaces', 3);
app.use("/customer",session({secret:"fingerprint_customer",resave: true, saveUninitialized: true}))

app.use("/customer/auth/*", function auth(req,res,next){
    if(req.session.authorization){
        let token = req.session.authorization.accessToken;
        if(token){
            jwt.verify(token, 'tokensecretkey',(err,data) => {
                if(err){
                    return res.status(403).json({message: "access token not valid"});
                }else{
                    req.user = data;
                    next();
                }
            });
        }else{
            return res.status(404).json({message: "access token is not provided"});
        }
    }else{
        return res.status(403).json({message: "login please to access this resource"});
    } 
});
 
const PORT =5000;

app.use("/customer", customer_routes);
app.use("/", genl_routes);

app.listen(PORT,()=>console.log("Server is running"));
