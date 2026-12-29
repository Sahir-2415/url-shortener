import linkModel from '../models/linkModel.js'
import generateSlug from '../utils/generateSlug.js'
import AppError from '../utils/AppError.js'

const redirectToOriginal=async(req,res)=>{
    const slug=req.params.slug

    const link=await linkModel.findOne({
        slug:slug
    })
    if(!link){
        // passing to central error handler , using throw here and not next like in validate.js bcz this is async and that was sync
        throw new AppError("No link with this slug present",404);
        // return res.status(404).json({
        //     message:"No link with this slug is present"
        // })
    }
    if(link.expiresAt && link.expiresAt<new Date()){
        // passing to central error handler
        throw new AppError("Link has expired",410);
    
        // return res.status(404).json({
        //     message:"Link has expired"
        // })
    }
    return res.redirect(302,link.originalUrl);
}

const createLink=async(req,res)=>{
    const {url,customSlug,expiresAt}=req.body;
    const isCustomSlug=Boolean(customSlug);
    for(let attempt=1;attempt<=5;attempt++){
        try{
            let slug=customSlug
            if(!isCustomSlug){ // if no custom slug is present
                slug=generateSlug();
            }
            const link= await linkModel.create({ // await because create function returns a promise
                    originalUrl:url,
                    slug:slug,
                    expiresAt:expiresAt || null,
                    userId:req.user?.userId || null
            })
            const shortUrl=`${process.env.BASE_URL}/${link.slug}`;
            return res.status(201).json({
                slug:link.slug,
                shortUrl
            })
        }catch(err){
            if(err.code===11000){
                if(isCustomSlug){ // if we created custom slug and it matches with already present one
                    // return res.status(409).json({// 409 means conflict , requested resource conflicts with existing data
                    //     message:"The slug already exists , Try another one"
                    // })
                    throw new AppError("The slug already exists,Try another one",409)
                }
                // continue executes 5 times if no custom slug is present
                continue;
            }
            console.log(err);
            // return res.status(500).json({
            //     message:"Server error"
            // })
            throw err
        }
    }

    throw new AppError("Unable to generate unique slug , please try again later",500);

    // return res.status(500).json({
    //     message:"Unable to generate unique slug , please try again later"
    // })
}


const getMyLinks=async(req,res,next)=>{
    try{
        const userId=req.user.userId;
        const search=req.query.search?.trim();
        // removes extra spaces and safely handles cases where no search parameter is provided
        const page=Number(req.query.page)||1;
        if(!Number.isInteger(page) || page<1){
            return next(new AppError("Invalid page number",400));
        }
        const limit=Number(req.query.limit)||10;
        if(!Number.isInteger(limit) || limit<1 || limit>50){
            return next(new AppError("Invalid limit",400));
        }
        const skip=(page-1)*limit;
        if(!userId){
            return next(new AppError("Unauthorizes",401));
        }
        const query={
            userId:userId
        }
        //starting with UserId ,this ensures that the users can only search their own links 
        if(search){
            query.$or=[
                {slug:{$regex:search,$options:'i'}},
                {originalUrl:{$regex:search,$options:'i'}}
            ];
        }
        // or means match either the slug or the url searched
        // option i means ignore uppercase and lowercase differences


        // const links=await linkModel.find({
        //     userId:userId
        // }).skip(skip).limit(limit).sort({createdAt:-1})
        // this shows the newest links first

        const links=await linkModel.find(query).skip(skip).limit(limit).sort({createdAt:-1})

        // const total=await linkModel.countDocuments({
        //     userId:userId
        // })

        const total=await linkModel.countDocuments(query);

        const totalPages=Math.ceil(total/limit);
        const hasNextPage=page<totalPages;
        const hasPreviousPage=page>1;
        return res.status(200).json({
            links,
            total,
            page,
            hasNextPage,
            hasPreviousPage,
            limit,
            totalPages
        })
    }catch(error){
        next(error);
        // means this is a mongo db error not an authentication error so it will be handled by central handler where the status code and message is passed
    }
}

const deleteLink=async(req,res,next)=>{
    try{
        const userId=req.user.userId
        const linkId=req.params.id;
        const link=await linkModel.findOneAndDelete({
            _id:linkId,
            userId:userId
        })
        if(!link){
            return next(new AppError("Link not found",404))
            // 404 handles someone trying to delete another user's links
        }
        return res.status(200).json({
            message:"Link deleted successfully"
        })
    }catch(error){
        next(error);
    }
}

const updateLinkExpiry=async(req,res,next)=>{
    try{
        const {expiresAt}=req.body;
        const linkId=req.params.id;
        const userId=req.user.userId;
        const link=await linkModel.findOneAndUpdate ({
            _id:linkId,
            userId:userId
        },{
            $set:{expiresAt:expiresAt}
        },{
            new:true
        }
        )
        if(!link){
            return next(new AppError("Link not found",404));
        }
        return res.status(200).json({
            message:"Link updated successfully",
            link
        })
    }catch(error){
        next(error);
    }
    
}

export default {redirectToOriginal,createLink,getMyLinks,deleteLink,updateLinkExpiry}