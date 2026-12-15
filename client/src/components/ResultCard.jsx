import {useState} from 'react'
function ResultCard({shortUrl}){
    const [copied,setCopied]=useState(false)
    const handleCopy=async()=>{
        try{
            await navigator.clipboard.writeText(shortUrl);
            // copies text to the clipboard
            setCopied(true)
        }catch(err){
            console.log('Failed to copy:',err)
        }
    }
    return(
        <div className='w-full bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-3'>
            <p className='text-sm font-semibold text-gray-700'>Your Shortened URL: </p>
            <div>
                <a href={shortUrl} target="_blank" rel="noreferrer" className='text-blue-600 font-medium text-sm break-all hover:underline flex-1'>{shortUrl}</a>
            </div>
            <button type="button" onClick={handleCopy} className='bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition shrink-0'>
                {copied?'Copied!':'Copy'}
            </button>
        </div>
    )
}
export default ResultCard;