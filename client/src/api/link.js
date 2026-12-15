const createLink=async(data)=>{
    let res;
    // THIS TRY CATCH BLOCK IS FOR FETCH CANNOT ESTABLISH A CONNECTION
    try{
        res=await fetch('/api/links',{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify(data)
    })
    }catch{
        throw new Error('Unable to connect to the server.Please Try Again later')
    }
    
    let result={};
    // THIS ERROR HANDLER IS FOR INVALID JSON WE GET
    try{
        result=await res.json();
    }catch{

    }

    // THIS ERROR HANDLER IS WHEN RES.OK IS FALSE AND WE CREATE AN ERROR WITH STATUS AND DETAILS
if(!res.ok){
    const error=new Error(
        result?.error?.message || `Request failed (${res.status})`
    );
    error.details=result?.error?.details;
    error.status=res.status
    // added status sp that we can use error.status to identify the specific case
    throw error
}

return result;
}
export default createLink;
// fetch sends a request to express backend
// content type tells we are sending json
// stringify converts js objects into json