import {useState} from 'react';

function LinkForm(){
    const[url,setUrl]=useState('');
    const[customSlug,setCustomSlug]=useState('');
    const[expiresAt,setExpiresAt]=useState('');

    const handleSubmit=(e)=>{
        e.preventDefault() // HTML forms normally refresh the page when submitted , we prevent that because react will handle submit
        console.log({
            url,customSlug,expiresAt
        })
    }

    return(
        <form onSubmit={handleSubmit}>
            <div>
                <label>Original URL</label>
                <input type="url" placeholder="https://example.com" value={url} onChange={(e)=>setUrl(e.target.value)} required />
            </div>
            <div>
                <label>Custom Slug (Optional)</label>
                <input type="text" placeholder="my-custom-link" value={customSlug} onChange={(e)=>setCustomSlug(e.target.value)} />
            </div>
            <div>
                <label>Expiry Date (Optional)</label>
                <input type="datetime-local" value={expiresAt} onChange={(e)=>setExpiresAt(e.target.value)} />
                {/* date time local gives the user a date time picker */}
            </div>
            <button type="submit">Create Short Link</button>
        </form>
    )
   
}
export default LinkForm