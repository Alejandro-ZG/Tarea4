const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const userSchema = new Schema({
    nombre: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
    },
    apellido: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
    },
    edad: {
        type: Number,
        required: true,
        min: 0,
        max: 120,
    }}, { 
        timestamps: true
});

userSchema.pre('save', function (next) {
    this.nombre = this.nombre.toLowerCase();
    this.apellido = this.apellido.toLowerCase();
    next();
});

const User = mongoose.model('User', userSchema);

module.exports = User;