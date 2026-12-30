export const refreshSession=async()=>{
    const response=await fetch(
        'http://localhost:5000/api/auth/refresh',
        {
            method:'POST',
            credentials:'include'
            // this tells browser to include cookies in the cross-origin request and accept cookies from the response
        }
    )
    // we are fetching the new access token from the backend on refreshing

    // what happens on backend ->
    // 1. reades the req.cookies.refreshToken , verifies it using refresh token secret  , extracts the user's ID , generates a new access token and sends it back to response

    const data=await response.json();
    if(!response.ok){
        throw new Error(data.error?.message || 'Session expired');
    }
    return data;
}