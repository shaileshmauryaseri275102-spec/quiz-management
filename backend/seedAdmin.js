require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected for seeding...');

    const adminEmail = 'admin@quiz.com';

    const existingAdmin = await User.findOne({ email: adminEmail });
    if (existingAdmin) {
      existingAdmin.password = 'test@1234';
      await existingAdmin.save();
      console.log('Super Admin found, updating to plaintext password...');
      console.log(`Email: ${adminEmail}`);
      console.log(`Password: test@1234`);
      process.exit(0);
    }

    const adminUser = await User.create({
      name: 'Super Admin',
      email: adminEmail,
      password: 'test@1234',
      role: 'admin'
    });

    console.log('====================================');
    console.log('Super Admin Successfully Created!');
    console.log(`Email: ${adminEmail}`);
    console.log(`Password: test@1234`);
    console.log('====================================');

    process.exit(0);

  } catch (error) {
    console.error('Error seeding admin: ', error);
    process.exit(1);
  }
};

seedAdmin();
