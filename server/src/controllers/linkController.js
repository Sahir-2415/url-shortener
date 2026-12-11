import linkModel from '../models/linkModel.js'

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
    try{
        const {url,customSlug}=req.body;
        const link=await linkModel.create({
            originalUrl:url,
            slug:customSlug
        })
        const shortUrl=`${process.env.BASE_URL}/${link.slug}`
        return res.status(201).json({
            slug:link.slug,
            shortUrl
        })
    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Server error"
        })
    }
}

export default {redirectToOriginal,createLink}