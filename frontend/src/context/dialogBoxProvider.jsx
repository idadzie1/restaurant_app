import { useState, useContext} from "react";
import {DialogboxContext} from './dialogboxContext'
import { UserContext } from '../context/userContext'

import Loader from '../components/Loader/Loader'

const DialogboxProvider = ({ children }) => {
    const [ dialog, setDialog ] = useState(false); 
    const [ response, setResponse ] = useState("Do you want to delete your account?");
    const [ errorMessage, setErrorMessage ] = useState("");
    const [ loading, setLoading ] = useState(false)
    const { currentUser} = useContext(UserContext);
    const token = currentUser?.token;

    const handleDeletAccount = async()=>{
        console.log("function call")
        setLoading(true);
        try {
            const response = await fetch(`${import.meta.env.VITE_REACT_APP_BASE_LOCAL_URL}/users/delete-account`, {
                method:'DELETE',
                headers: {
                          Authorization: `Bearer ${token}`
                      }
            })

            const data = await response.json();
            console.log(data)
            if(!response.ok){
                setErrorMessage(data.message);
                return
            }

            setResponse(data.message)
            
            
        } catch (error) {
            setErrorMessage(error.message)
            return
            
        } finally{
            setLoading(false)
        }
        
    }

    // if(loading){
    //     return <Loader />
    // }

    return(
        <DialogboxContext.Provider value={{ dialog, setDialog, response, setResponse, loading, errorMessage, handleDeletAccount}}>
            {children}    
        </DialogboxContext.Provider>
    )

}

export default DialogboxProvider;