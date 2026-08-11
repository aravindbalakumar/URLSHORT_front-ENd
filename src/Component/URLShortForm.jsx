import { use, useEffect, useState } from 'react';
import style from "./URLShort.module.css";
import axios from 'axios';
import { ShortURLCreateRequestBody } from '../DataModels';

export default function URLShortForm() {
  
const [value, setValue] = useState('');
const [shortURL, setShortURL] = useState(null);
const[password, setPassword] = useState("");
const [secure, setSecure] = useState(false);
const [loader, SetLoader] = useState(false);
const handleChange = (e) => {
    setValue(e.target.value);
};

const handleSubmit = (e) => {
    
    e.preventDefault();
    if(loader) return;
    SetLoader(true);
    CreateShortURL(new ShortURLCreateRequestBody(value,secure,password));
    console.log('Input value:', value);
    
};
function resetForm()
{
    setValue('');
    setPassword(null);
    setSecure(false);
    SetLoader(false);
}
async function CreateShortURL(value) {
    try {
        console.log('Request body:', value);
        var request = await axios.post('https://urlsortner-sparkling-shadow-6910.fly.dev/Create', value, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        if (request.status === 200) {
            resetForm();
            setShortURL(request.data);
            console.log('Shortened URL:', request.data);
        }
    } catch (error) {
        resetForm();
        console.error('Error shortening URL:', error.code, error.message);
    }
}

return (
    <>{loader ? <div className={style.loader}></div> :
        <form className={style.formContainer} onSubmit={handleSubmit}>
            <input
                className={style.formElement}
                type="text"
                value={value}
                onChange={handleChange}
                placeholder="Enter text"
            />
            <div className={style.formSingleElement}>
                <label htmlFor="secureCheckbox">IsPasswordSecure</label>
                <input type="checkbox"  value={secure} onChange={(e) => setSecure(e.target.checked)}/>
                </div>
                {secure? <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Enter Password'/>:null}
                {shortURL!=null || shortURL!=undefined?<div>{window.location.protocol}//{window.location.host}/{shortURL.url}</div>:null}
            <button className={style.formElement} type="submit">Submit</button>
        </form>
    }
    </>
);
}
