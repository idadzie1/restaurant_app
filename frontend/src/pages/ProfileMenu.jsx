import React from 'react'
import { Link } from 'react-router-dom'
import { useState, useContext, useEffect, useRef } from 'react';
import { DialogboxContext } from '../context/dialogboxContext';


const ProfileMenu = ({click, showProfileMenu, setShowProfileMenu, arrowRef}) => {
        
    const { dialog, setDialog, response, setResponse } = useContext(DialogboxContext)
           
        const menuProfileRef = useRef(null);     
        

    useEffect(() => {
        const handleClickOutside = (e) => {
            if ( menuProfileRef.current && !menuProfileRef.current.contains(e.target) && arrowRef.current &&
            !arrowRef.current.contains(e.target)){
                setShowProfileMenu(false);
              }};

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [setShowProfileMenu, arrowRef]);

      

  return (    
    <>
     
    { showProfileMenu  && <div className='profile' ref={menuProfileRef}>
           
        <ul className='profile-menu'>
            <Link to='/changeprofilepicture'>
                <li onClick={click}>Change Profle Pic</li>
            </Link>

            <Link to='/ChangePassword'>
                <li onClick={click}>Change Password</li>
            </Link>

            <Link className='only-mobile' to='/LogOut'>
                <li onClick={click}>Log Out</li> 
            </Link>            

            <Link className='account-delete'>
               
                 <li onClick={()=> {
                    click()                    
                    setDialog(true)
                    setShowProfileMenu(false);                    
                 }}>Delete Account</li>   
            </Link>             

        </ul>      
    </div>}    
    </>
  )
}

export default ProfileMenu
