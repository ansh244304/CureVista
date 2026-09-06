"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendAppointmentBookedEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const transporter = nodemailer_1.default.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL,
        pass: process.env.APP_PASSWORD,
    },
});
const sendAppointmentBookedEmail = async (email, patientName, doctorName, date) => {
    await transporter.sendMail({
        from: process.env.EMAIL,
        to: email,
        subject: "Appointment Booked - CureVista",
        html: `
            <h2>Appointment Confirmed</h2>

            <p>Hello ${patientName},</p>

            <p>Your appointment has been booked successfully.</p>

            <p><b>Doctor:</b> ${doctorName}</p>

            <p><b>Date:</b> ${date.toLocaleDateString()}</p>

            <p><b>Time:</b> ${date.toLocaleTimeString()}</p>

            <br/>

            <p>Thank you for using CureVista.</p>
        `,
    });
};
exports.sendAppointmentBookedEmail = sendAppointmentBookedEmail;
