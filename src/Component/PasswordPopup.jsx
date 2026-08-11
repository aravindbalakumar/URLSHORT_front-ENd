import styles from "./URLShort.module.css";
import axios from 'axios';
import { useState } from "react";
import { ShortURLCreateRequestBody } from '../DataModels';

export default function PasswordPopup({ shortID }) {
   const [password, SetPassword] = useState("")
   return (
      <div className={styles.popup}>
         <form className={styles.popup_Form} onSubmit={(e) => handleSubmit(e, shortID, password)}>
         
            <div className={styles.popup_Form_Title}>This URL is password protected.</div>
            <div className={styles.popup_Form_Label_Entry}><label htmlFor="password">Password:</label>
            <input type="password" value={password} onChange={(e) => SetPassword(e.target.value)} placeholder='Enter Password' />
            </div>
            <button type="submit">Submit</button>
         </form>
      </div>);
}

async function RedirectWithPassword(shortURLID, password) {
   await axios.post(`https://urlsortner-sparkling-shadow-6910.fly.dev/Resolve/p`,
      {
         shortID: shortURLID,
         password: password
      }).then((response) => {
         if (response.status === 200) {
            console.log('Redirecting to URL:', response.data);
            let target = response.data.originalURL;

            if (!target.startsWith("http")||!target.startsWith("https")) {
               target = "https://" + target;
            }
            window.location.href = target;
         }
      }).catch((error) => {
         console.error('Error redirecting to URL:', error.code, error.message);
      });
}
function handleSubmit(e, shortURLID, password) {

   e.preventDefault();
   if (password === "") return;
   console.log({
      shortID: shortURLID,
      password: password
   });
   RedirectWithPassword(shortURLID, password);
}