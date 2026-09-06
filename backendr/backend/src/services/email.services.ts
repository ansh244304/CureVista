import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL,
        pass: process.env.APP_PASSWORD,
    },
});

export const sendAppointmentBookedEmail = async (
    email: string,
    patientName: string,
    doctorName: string,
    date: Date
) => {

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