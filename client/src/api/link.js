const createLink=async(data)=>{
    const res=await fetch('/api/links',{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify(data)
    })


const result=await res.json()
if(!res.ok){
    const error=new Error(result.error.message);
    error.details=result.error.details;
    throw error
}

return result;
}
export default createLink;
// fetch sends a request to express backend
// content type tells we are sending json
// stringify converts js objects into json