const { Schema, model } = require("mongoose")
const { createHmac,randomBytes } = require('crypto');
const { createTokenForUser } = require("../services/auth");

const userSchema = new Schema({
    fullName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    salt: {
        type: String,
    },
    password: {
        type: String,
        required: true,
    },
    profilephoto: {
        type: String,
        default: "../public/images/user.png",
    },
    role: {
        type: String,
        enum: ["USER", "ADMIN"],
        default: "USER"
    },
}, { timestamps: true })

userSchema.pre('save', function (next) {
    if (this.isModified('password')) {
        this.salt = randomBytes(16).toString('hex');
        this.password = createHmac("sha256", this.salt)
            .update(this.password)
            .digest('hex')
    }
    next();  
})

userSchema.static("matchPasswordAndGenerateToken", async function (email, password) {
   const user =  await  this.findOne({ email })
    if (!user) throw new Error('User not found')
    const salt = user.salt
    const hashedPassword = user.password
    const userPasswordHash = createHmac("sha256", salt)
        .update(password)
        .digest('hex')

    if (hashedPassword !== userPasswordHash) throw new Error('incorrect password')
    
    const token = createTokenForUser(user)


    return token


})

const User = model('user', userSchema)

module.exports = User;