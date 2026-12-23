import jwt from 'jsonwebtoken'
const generateTokens=(userId)=>{
    const accessToken=jwt.sign(
        {userId},
        process.env.ACCESS_TOKEN_SECRET,
        {expiresIn:process.env.ACCESS_TOKEN_EXPIRY}
    )
    const refreshToken=jwt.sign(
        {userId},
        process.env.REFRESH_TOKEN_SECRET,
        {expiresIn:process.env.REFRESH_TOKEN_EXPIRY}
    )
    return {accessToken,refreshToken};
};

// we use 2 diff secrets for security and isolation 

export default generateTokens;