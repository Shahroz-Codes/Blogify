const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const { connectToMongoDB } = require('./DBconnection')
const cookieParser = require('cookie-parser')
const { checkForAuthenticationCookie } = require('./middlewares/authentication');
const Blog = require('./models/blog')
const path = require('path')

//routes
const userRoute = require("./routes/user");
const blogRoute = require('./routes/blogroute')
//
connectToMongoDB('mongodb://127.0.0.1:27017/blogify').then(() => console.log("DB conected"));

//middlewares
app.use(express.urlencoded({ extended: false }))
app.use(express.json());
app.use(cookieParser())
app.use(checkForAuthenticationCookie('token'))
app.use(express.static(path.resolve('./public')))

//
app.set('view engine', 'ejs');
app.set('views', './views');


//routes
app.get('/', async (req, res) => {
    const allBlogs = await Blog.find({}).sort()
    res.render('homepage', {
        user: req.user,
        blogs: allBlogs,
    });
});

app.use('/user', userRoute)

app.use('/blog', express.static(path.resolve('./public')), blogRoute)

app.listen(PORT, () => { console.log(`Server is running on port ${PORT}`); });