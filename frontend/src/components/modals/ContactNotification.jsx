import React from 'react'


// Using this same modal for account deletion. 
const ContactNotification = ({response, onclick}) => {
  return (
    <div className='confirmation-modal'>
       <div className="modal-information">
         <div className="confirmation-notice">
             <p>{response}</p>
         </div>
         <div className="buttons-controls">         
               <button onClick={onclick}>Ok</button>                   
         </div>
       </div>      
     </div>
  
  )
}

export default ContactNotification



