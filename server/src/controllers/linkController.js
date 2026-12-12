import linkModel from '../models/linkModel.js'
import generateSlug from '../utils/generateSlug.js'

const redirectToOriginal=async(req,res)=>{
    const slug=req.params.slug

    const link=await linkModel.findOne({
        slug:slug
    })
    if(!link){
        return res.status(404).json({
            message:"No link with this slug is present"
        })
    }
    if(link.expiresAt && link.expiresAt<new Date()){
        return res.status(404).json({
            message:"Link has expired"
        })
    }
    return res.redirect(302,link.originalUrl);
}

const createLink=async(req,res)=>{
    const {url,customSlug}=req.body;
    const isCustomSlug=Boolean(customSlug);
    for(let attempt=1;attempt<=5;attempt++){
        try{
            let slug=customSlug
            if(!isCustomSlug){ // if no custom slug is present
                slug=generateSlug();
            }
            const link= await linkModel.create({ // await because create function returns a promise
                    originalUrl:url,
                    slug:slug
            })
            const shortUrl=`${process.env.BASE_URL}/${link.slug}`;
            return res.status(201).json({
                slug:link.slug,
                shortUrl
            })
        }catch(err){
            if(err.code===11000){
                if(isCustomSlug){ // if we created custom slug and it matches with already present one
                    return res.status(409).json({// 409 means conflict , requested resource conflicts with existing data
                        message:"The slug already exists , Try another one"
                    })
                }
                // continue executes 5 times if no custom slug is present
                continue;
            }
            console.log(err);
            return res.status(500).json({
                message:"Server error"
            })
        }
    }
    return res.status(500).json({
        message:"Unable to generate unique slug , please try again later"
    })
}

export default {redirectToOriginal,createLink}