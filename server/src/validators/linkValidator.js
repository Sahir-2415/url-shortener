import {z} from 'zod'
const reservedSlug=[
    "api",
    "login",
    "signup",
    "dashboard",
    "admin",
    "register"
]
export const createLinkSchema=z.object({
    url:z.url({
        error:"Please enter a valid URL"
    }).refine((value)=>{
        try{
            const protocol=new URL(value).protocol
            return protocol==="http:" || protocol==="https:"
        }catch(err){
            return false;
        }
        // const protocol= new URL(value).protocol;
        // return protocol ==="http:" || protocol==="https:"
    },{
        message:"Only HTTP and HTTPS URLs are allowed"
    }),
    customSlug:z.string().min(3,{
        message:"The min Length of customSlug should be 3"
    }).max(30,{
        message:"Slug cannot exceed 30 characters"
    }).regex(/^[a-z0-9_-]+$/,{
        message:"The slug can only contain lowercase letters , numbers, hyphens and underscores"
    }).refine((slug)=>!reservedSlug.includes(slug),{
        message:"This slug is reserved"
    }).optional(),
    expiresAt:z.coerce.date().refine((date)=>date > new Date(),{
        message:"Expiry date must be in the future"
    }).optional()
})


export const updateExpirySchema=z.object({
    expiresAt:z.coerce.date()
    .refine(
        date=>new Date(date)>new Date(),
        "Expiry date must be in the future"
    ).nullable()
})

