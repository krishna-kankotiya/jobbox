import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import User from './src/models/User';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/job-board');
    console.log('Connected to DB');

    // Clean DB
    await User.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('password123', salt);

    await User.create({
      name: 'Demo Recruiter',
      email: 'recruiter@demo.com',
      passwordHash,
      role: 'recruiter',
    });

    await User.create({
      name: 'Demo Candidate',
      email: 'candidate@demo.com',
      passwordHash,
      role: 'candidate',
    });

    console.log('Seeded successfully:');
    console.log('Recruiter: recruiter@demo.com / password123');
    console.log('Candidate: candidate@demo.com / password123');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
