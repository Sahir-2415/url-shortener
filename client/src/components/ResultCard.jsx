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
        <div>
            <p>Your Shortened URL: </p>
            <a href={shortUrl} target="_blank" rel="noreferrer">{shortUrl}</a>
            <button type="button" onClick={handleCopy}>
                {copied?'Copied!':'Copy'}
            </button>
        </div>
    )
}
export default ResultCard;