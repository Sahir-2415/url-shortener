import {useState} from 'react';
import {useMutation} from '@tanstack/react-query'
import createLink from '../api/link.js';
import ResultCard from '../components/ResultCard.jsx'
function LinkForm(){
    const[url,setUrl]=useState('');
    const[customSlug,setCustomSlug]=useState('');
    const[expiresAt,setExpiresAt]=useState('');
    const[fieldErrors,setFieldErrors]=useState({});
    // for field specific errors
    const[generalError,setGeneralError]=useState('');
    // for general errors

    // useMutation manages API request
    const mutation=useMutation({
        mutationFn:createLink,
        // mutationFn tells which function to execute

        // Thiss is the function that executes if the API request fails
        onError:(error)=>{
            setFieldErrors({}); // reset previous errors
            setGeneralError('');

            /*

            BACKEND SENDS TWO TYPES OF ERRORS , 1. is normal status and message 
            2. is details array with field(where the error occurred) and message

            */


            if(error.details){
                const errors={};
                error.details.forEach((item)=>{
                    errors[item.field]=item.message
                })
                setFieldErrors(errors);
            }else if(error.status===409){
                setFieldErrors({
                    customSlug:error.message
                })
            }else{
                setGeneralError(error.message)
            }
        }

    })
    const handleSubmit=(e)=>{
        e.preventDefault() // HTML forms normally refresh the page when submitted , we prevent that because react will handle submit

        setFieldErrors({});
        setGeneralError('');
        // This prevents old errors from being visible after a new submission

        const data={
            url:url.trim(),
            ...(customSlug.trim() && {customSlug:customSlug.trim()}),
            ...(expiresAt && {
                expiresAt: new Date(expiresAt).toISOString()
                // new Date(expiresAt).toISOString converts int to a standardized UTC date string
            })
        }
        mutation.mutate(data)
    }

    return(
        <form onSubmit={handleSubmit}
        className='w-full max-w-md bg-white p-6 rounded-xl shadow-md space-y-5'>
            <div>
                <label htmlFor='url' className='block text-sm font-medium text-gray-700'>Original URL</label>
                <input id="url" type="url" placeholder="https://example.com" value={url} onChange={(e)=>setUrl(e.target.value)} required 
                className={`w-full border rounded-lg px-3 py-2 mt-1 outline-none focus:ring-2 focus:ring-blue-500 ${fieldErrors.url?'border-red-500':'border-gray-300'}`}
                />
                {fieldErrors.url && (<p className='text-sm text-red-500 mt-1'>{fieldErrors.url}</p>)}
            </div>
            <div>
                <label htmlFor='customSlug' className='block text-sm font-medium text-gray-700'>Custom Slug (Optional)</label>
                <input id="customSlug" type="text" placeholder="my-custom-link" value={customSlug} onChange={(e)=>setCustomSlug(e.target.value)}
                className={`w-full border rounded-lg px-3 py-2 mt-1 outline-none focus:ring-2 focus:ring-blue-500 ${fieldErrors.customSlug?'border-red-500':'border-gray-300'}`}
                />
                {fieldErrors.customSlug && (<p className='text-sm text-red-500 mt-1'>{fieldErrors.customSlug}</p>)}
            </div>
            <div>
                <label htmlFor='expiresAt' className='block text-sm font-medium text-gray-700'>Expiry Date (Optional)</label>
                <input id="expiresAt" type="datetime-local" value={expiresAt} onChange={(e)=>setExpiresAt(e.target.value)} 
                
                className={`w-full border rounded-lg px-3 py-2 mt-1 outline-none focus:ring-2 focus:ring-blue-500 ${fieldErrors.expiresAt?'border-red-500':'border-gray-300'}`}

                />
                {/* date time local gives the user a date time picker */}
                {fieldErrors.expiresAt && (
                    <p className='text-sm text-red-500 mt-1'>{fieldErrors.expiresAt}</p>
                )}
            </div>
            <button type="submit" disabled={mutation.isPending} className='w-full bg-blue-600 text-white font-semibold py-2.5 rounded-lg hover:bg-blue-700 transition disabled:bg-blue-300 disabled:cursor-not-allowed'>
                {mutation.isPending? 'Creating...':'Create Short Link'}
            </button>
            {mutation.isSuccess && (
                // <p>Short URL: {mutation.data.shortUrl}</p>
                <ResultCard shortUrl={mutation.data.shortUrl}/>
            )}
            
            {/* Display general error */}
                {generalError && (
                    <p className='text-sm text-red-600 bg-red-50 p-3 rounded-lg'>{generalError}</p>
                )}
            
        </form>
    )
   
}
export default LinkForm