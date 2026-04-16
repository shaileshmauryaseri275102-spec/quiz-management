require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const run = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  const users = await User.find();
  for (let u of users) {
    console.log('User:', u.email);
    console.log('Raw Hash length:', u.password.length);
    console.log('Raw Hash:', u.password);
    console.log('Test "password123":', await bcrypt.compare('password123', u.password));
    console.log('Test "test@1234":', await bcrypt.compare('test@1234', u.password));
    console.log('---');
  }
  process.exit();
}
run();
