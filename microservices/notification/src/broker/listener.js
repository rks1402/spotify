import { subscribeToQueue } from "../broker/rabbit.js";
import sendEmail from "../utils/email.js";

function startListener() {
  subscribeToQueue("user_created", async (msg) => {
    const {
      email,
      fullName: { firstName, lastName },
      role,
    } = msg;

    const template = `
        <h1>Welcome to Spotify</h1>
        <p>Dear ${firstName} ${lastName},</p>
        <p>Thank you for registering with Spotify Piper. We are excited to have you with us.</p>
        <p>Your role is: ${role}</p>
        <p>We hope you enjoy our services.</p>
        <br/>
        <p>Best regards,</p>
        <p>Spotify Piper Team</p>
    `;

    await sendEmail(
      email,
      "Welcome to Spotify",
      "Thank you for registering with Spotify",
      template
    );
  });
}

export default startListener;