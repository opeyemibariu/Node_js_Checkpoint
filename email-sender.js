require('dotenv').config();

const password = process.env.PASS_WORD
const myEmail = process.env.MY_EMAIL
const theirEmail = process.env.THEIR_EMAIL

// the two email used are mine, just wanted to test.

const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: myEmail,
    pass: password
  }
});

const mailOptions = {
  from: myEmail,
  to: theirEmail,
  subject: 'Hello',
  text: 'Welcome to our app!'
};

transporter.sendMail(mailOptions, (err, info) => {
  if (err) console.log(err);
  else console.log('Email sent:', info.response);
});