const { Schema } = require("mongoose")
const crypto = require('crypto');

const userSchema = new Schema({
    fullname: {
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
        required: true,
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
        this.salt = crypto.randomBytes(16).toString('hex');
        this.password = crypto.pbkdf2Sync(this.password, this.salt, 1000, 64, 'sha512').toString('hex');
    }
    next();
})

const User = model('user', userSchema)

module.exports = User;