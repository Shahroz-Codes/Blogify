const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const { connectToMongoDB } = require('./DBconnection')
const cookieParser = require('cookie-parser')
const { checkForAuthenticationCookie } = require('./middlewares/authentication');


//routes
const userRoute = require("./routes/user");

//
connectToMongoDB('mongodb://127.0.0.1:27017/blogify').then(() => console.log("DB conected"));

//middlewares
app.use(express.urlencoded({ extended: false }))
app.use(express.json());
app.use(cookieParser())
app.use(checkForAuthenticationCookie('token'))

app.set('view engine', 'ejs');
app.set('views', './views');


//routes
app.get('/', (req, res) => {
    res.render('homepage',{
        user: req.user,
    }, console.log(req.user));
});
app.use('/user', userRoute)

app.listen(PORT, () => { console.log(`Server is running on port ${PORT}`); });