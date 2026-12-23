const { Schema } = require("mongoose");
const plmImport = require("passport-local-mongoose");
const passportLocalMongoose = plmImport.default || plmImport;

const UsersSchema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
});

UsersSchema.plugin(passportLocalMongoose);

module.exports = { UsersSchema };
