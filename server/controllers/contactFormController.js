
const  { Resend } =require('resend')
const HttpError = require("../models/errorModel");

const publicContactForm = async (req, res, next)=>{
    
    try {
       
             const { name, email, subject, message } = req.body;
             if(!name, !email, !subject, !message){
                return next(new HttpError("Please fill in all fields to proceed", 422))
             }

             if(!process.env.RESEND_API_KEY || !process.env.SENDER_EMAIL || !process.env.ADMIN_EMAIL){
            throw new Error("Resend email environment variables are missing.");
            }
       

            const resend = new Resend(process.env.RESEND_API_KEY);

            const { data, error } = await resend.emails.send({
                from: process.env.SENDER_EMAIL,
                to: process.env.ADMIN_EMAIL,
                replyTo: email.trim(),
                subject: `Contact Form: ${subject.trim()}`,
                html: `
                    <h2>New Contact Form Message</h2>

                    <p><strong>Name:</strong> ${name}</p>

                    <p><strong>Email:</strong> ${email}</p>

                    <p><strong>Subject:</strong> ${subject}</p>

                    <h3>Message</h3>

                    <p>${message}</p>
                    `,
                text: `
                    New Contact Form Message

                    Name: ${name}
                    Email: ${email}
                    Subject: ${subject}

                    Message:
                    ${message}
                     `            
            });
            
            if(error){
                console.error("Contact Form Error:", error);
                return next(new HttpError("Message was not delivered, Try again", 500))
            }

            res.status(200).json({
            message: "Your message has been successfully delivered."
        })     
       
        
    } catch (error) {
        console.error("Contact Form Error:", error);

        return next(new HttpError("An error occurred while sending your message.", 500));
    }
}

module.exports={ publicContactForm }