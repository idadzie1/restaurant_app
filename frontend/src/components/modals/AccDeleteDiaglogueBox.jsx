import React, { useContext } from 'react'
import { useEffect } from 'react';
import { DialogboxContext } from '../../context/dialogboxContext'
import { useNavigate } from 'react-router-dom'
import { UserContext } from '../../context/userContext'




// const AccDeleteDiaglogueBox = () => {

//     const {
//         dialog,
//         setDialog,
//         response,
//         errorMessage,
//         handleDeletAccount,
//         loading
//     } = useContext(DialogboxContext);

//      const {setCurrentUser} = useContext(UserContext)
//     const navigate = useNavigate();

//     if (!dialog) return null;

//     const handleConfirmation = async () => {
//         const success = await handleDeletAccount();

//         if (success) {
//             setDialog(false);
//             // Clear authentication and update UserContext here.
//             // For example, call your logout/reset function.               
//                 setCurrentUser(null)
//                 navigate('/login')
            
//         }
//     };

//     return (                    

//             <div className="confirmation-modal">

//                         <div className="modal-information">

//                             <div className="confirmation-notice">
//                                 <p>
//                                     {errorMessage || response}
//                                 </p>
//                             </div>

//                             <div className="buttons-controls">

//                                 <button
//                                     onClick={handleConfirmation}
//                                     disabled={loading}
//                                 >
//                                     {loading ? "Deleting..." : "Yes"}
//                                 </button>

//                                 <button
//                                     onClick={() => setDialog(false)}
//                                     disabled={loading}
//                                 >
//                                     No
//                                 </button>

//                             </div>

//                         </div>

//                     </div>
//     );
// };

// export default AccDeleteDiaglogueBox;


const AccDeleteDiaglogueBox = () => {

    const {
        dialog,
        setDialog,
        response,
        errorMessage,
        handleDeletAccount,
        loading
    } = useContext(DialogboxContext);

    const { setCurrentUser } = useContext(UserContext);
    const navigate = useNavigate();

    if (!dialog) return null;

    const handleConfirmation = async () => {

        const success = await handleDeletAccount();

        if (success) {
            setDialog(false);

            // Clear the authenticated user
            setCurrentUser(null);

            // Redirect to login
            navigate('/login', { replace: true });
        }
    };

    return (
        <div className="confirmation-modal">

            <div className="modal-information">

                <div className="confirmation-notice">
                    <p>
                        {errorMessage || response}
                    </p>
                </div>

                <div className="buttons-controls">

                    <button
                        onClick={handleConfirmation}
                        disabled={loading}
                    >
                        {loading ? "Deleting..." : "Yes"}
                    </button>

                    {!loading && (
                        <button
                            onClick={() => setDialog(false)}
                        >
                            No
                        </button>
                    )}

                </div>

            </div>

        </div>
    );
};

export default AccDeleteDiaglogueBox;


