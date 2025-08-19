const { Router } = require('express');
const router = Router();
const Blog = require("../models/blog")
const multer = require("multer")
const path = require("path")

//storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, `./public/uploads/`)
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + file.originalname
        cb(null, uniqueSuffix)
    }
})

const upload = multer({ storage: storage })

//
router.get('/add', (req, res) => {
    return res.render('AddBlog', {
        user: req.user,
    });
})
router.get('/:id', async(req, res) => {
    const blog = await Blog.findById(req.params.id)
    // console.log(blog);
  
    return res.render('blog', {
        user: req.user,
        blog,
    });
})


router.post('/', upload.single('coverImage'), (req, res) => {
    console.log(req.body);
    const {
        content,
        title,
    } = req.body
    Blog.create({
        content,
        title,
        createdby: req.user._id,
        coverImage: `uploads/${req.file.filename}`
    })
    return res.redirect('/blog/id')
})

router.get('/signup', (req, res) => {
    return res.render('signup');
})

router.get('/logout', (req, res) => {
    res.clearCookie('token').redirect('/')
})


module.exports = router;