
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ContactNotification from '../components/modals/ContactNotification';
import Loader from '../components/Loader/Loader'

const ContactForm = () => {    
const [ contactData, setContactData ] = useState({
    name:"",
    email:"",
    subject:"",
    message:""
})

const [ errorMessageStatus, setErrorMessageStatus ] = useState(false);
const [ response, setResponse ] = useState("");
const [ messageType, setMessageType ] = useState(null);
const [ loading, setLoading ] = useState(false)

const handleChanges=(e)=>{
    const name = e.target.name;
    const value = e.target.value;

    setContactData(prev=>({...prev, [name]:value}))
     
}

const handleClear=()=>{
    setContactData({
        name:"",
        email:"",
        subject:"",
        message:""
    })
       
    
}

const handleSubmit= async(e)=>{
    setLoading(true);
    e.preventDefault();
        try {        
        
            if(!contactData.name.trim() || !contactData.email.trim() || !contactData.subject.trim() || !contactData.message.trim()){
                setMessageType("error");
                setResponse("Please complete all fields.");
                // setErrorMessageStatus(true)
                return 
            }

            
            const response = await fetch(`${import.meta.env.VITE_REACT_APP_BASE_URL}/contact/public-contactform`, {
                method: "POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(contactData)
            })

           
            const data = await response.json()

            if(!response.ok){
                setMessageType("error")        
                setErrorMessageStatus(true)
                setResponse(data.message || "Unable to send your message.");
                return
            }

            setResponse(data.message || "Message Successfully delivered")
            setMessageType("success")

            } catch (error) {
                setMessageType("error");
                setResponse(error.message || "Something went wrong. Please try again.");
            } finally{
                setLoading(false)
            }
}

   if(loading){
    return <Loader />
   }     
 
  return (
    
    <section className='contact-form'>
        {messageType === "success"? <ContactNotification response={response} onclick={()=>{
            setMessageType(null)
            setContactData({
                name:"",
                email:"",
                subject:"",
                message:""
            })
        
        }}/> : ""}
        {messageType ==="error"? <ContactNotification response={response} onclick={()=>setMessageType(null)}/> : ""}
        <h2>Let's Get Talking</h2>
        <div className="main-contact-form">
            <form className='main-contact' onSubmit={handleSubmit}>
                <div className="sender-details">
                    <label htmlFor="name">Your Name</label>
                    <input type="text"
                        name='name'
                        value={contactData.name}
                        onChange={handleChanges}
                        placeholder='Kofi Mensah' 
                        className='name'
                        required                        
                    />
           
                    <label htmlFor="email">Your Email</label>
                    <input type="email"
                        name="email"
                        value={contactData.email}
                        onChange={handleChanges}
                        placeholder='example@email.com'
                        className="email"
                        required
                         
                    />          

                    <label htmlFor="subject">Subject</label>    
                    <input type="text"
                        name="subject"
                        value={contactData.subject}
                        onChange={handleChanges} 
                        className="subject"       
                        required
                    />       

                </div> 
                <div className="sender-message">
                    <label htmlFor="">Message</label>
                    <textarea 
                        type='text'
                        value={contactData.message}
                        onChange={handleChanges} 
                        name="message" 
                        id="message" 
                        className='message'
                        required 
                        />                         
                                    
                </div>    
                <div className="message-action-buttons">
                    <button type='submit'>Send</button>
                    <button type='button' onClick={handleClear}>Clear</button>
                </div>           
            </form>
            
        </div>
            <h4>
                GhanaRestaurantsHub — Connecting People to Ghana's Restaurants and Food Destinations.               
            </h4>
    </section>
  )
}

export default ContactForm
