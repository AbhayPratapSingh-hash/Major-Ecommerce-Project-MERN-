import dotenv from "dotenv";
import nodemailer from "nodemailer";
import express from "express";
dotenv.config();
//mailcontroller
const sendMail = async ({ to, subject, text }) => {


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "abhaypratapsingh875099@gmail.com",
    pass: "Sonisharma1",
  },
});
 const mailOptions = {
  from: "abhaypratapsingh875099@gmail.com",
    to: to,
    subject: subject,
    text: text,
  };

try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent: " + info.response);
  } catch (error) {
    console.log("Error sending email: " + error);
  } 


};
export default sendMail;