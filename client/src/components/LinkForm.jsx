import {useState} from 'react';
import {useMutation} from '@tanstack/react-query'
import createLink from '../api/link.js';
import ResultCard from '../components/ResultCard.jsx'
function LinkForm(){
    const[url,setUrl]=useState('');
    const[customSlug,setCustomSlug]=useState('');
    const[expiresAt,setExpiresAt]=useState('');

    // useMutation manages API request
    const mutation=useMutation({
        mutationFn:createLink
        // mutationFn tells which function to execute
    })
    const handleSubmit=(e)=>{
        e.preventDefault() // HTML forms normally refresh the page when submitted , we prevent that because react will handle submit
        const data={
            url,
            ...(customSlug.trim() && {customSlug:customSlug.trim()})
        }
        mutation.mutate(data)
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
            <button type="submit" disabled={mutation.isPending}>
                {mutation.isPending? 'Creating...':'Create Short Link'}
            </button>
            {mutation.isSuccess && (
                // <p>Short URL: {mutation.data.shortUrl}</p>
                <ResultCard shortUrl={mutation.data.shortUrl}/>
            )}
            {
                mutation.isError &&(
                    <p>Error:{mutation.error.message}</p>
                )
            }
        </form>
    )
   
}
export default LinkForm