import { useEffect, useState } from 'react';
import PasswordPopup from './PasswordPopup';
import axios from 'axios';
import { status } from '../DataModels';
import { useParams } from 'react-router-dom';
export default function URLShortRedirect() {
    const { shortURL } = useParams();
    const [shortID, SetShortID] = useState(null);
    const [redirectStatus, SetRedirectStatus] = useState(status.YET_TO_START);
    useEffect(() => { RedirectToURL(); }, [shortURL]);// this is done so that we do not call it continously and also to note calling 
    // RedirectToURL() here will cause it to be called only when the component is mounted and when the shortURL changes, preventing continuous calls and ensuring that the redirect logic is executed at the appropriate times.

    async function RedirectToURL() {
        SetShortID(shortURL);
        SetRedirectStatus(status.PROCESSING);
        await axios.get(`https://urlsortner-sparkling-shadow-6910.fly.dev/Resolve/${shortURL}`).then((response) => {
            if (response.status === 200) {
                console.log('Redirecting to URL:', response.data);
                SetRedirectStatus(status.SUCCESS);
                // window.location.href = response.data.originalURL;
            }
        }
        ).catch((error) => {
            // console.log("Error code:", error.response.status);
            if (error.response.status === 401) {
                SetRedirectStatus(status.ERROR_RESTRICTION);
            }
            else {
                SetRedirectStatus(status.ERROR_GENERAL);
            }
            // console.error('Error redirecting to URL:', error.code, error.message);
        });
    }



    function StateBasedRendering() {
        switch (redirectStatus) {
            case status.PROCESSING:
                return <h2>Redirecting...</h2>
            case status.START:
                return <h2>Redirect Started...</h2>
            case status.ERROR_RESTRICTION:
                return <PasswordPopup shortID={shortURL} />
            case status.ERROR_GENERAL:
                return <h2>An error occurred while redirecting.</h2>
            default:
                return <h2>Redirect yet to be started</h2>
        }
    }
    // RedirectToURL();
    // The above line is commented out because calling RedirectToURL() directly in the component body would cause it to execute on every render,
    // leading to an infinite loop of API calls and state updates. By using the useEffect hook with the shortURL dependency, we ensure that RedirectToURL() is called only when the component mounts or when the shortURL changes, preventing continuous calls and ensuring that the redirect logic is executed at the appropriate times.
    return (
        <>
            {StateBasedRendering(redirectStatus)}
            {/* {RedirectToURL()} */}
        </>
    );
}
