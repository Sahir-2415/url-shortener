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

export default redirectToOriginal