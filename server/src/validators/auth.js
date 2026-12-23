import {z} from 'zod';

export const signupSchema=z.object({
    email:z.email({
        error:"Please enter a valid email"
    }).transform(value=>value.trim().toLowerCase()),
    password:z.string().min(
        8,"Password must be at least 8 characters"
    )
    .max(64,"password cannot exceed 64 characters")
})

export const loginSchema=z.object({
    email:z.email({
        error:"Please enter a valid email"
    }).transform(value=>value.trim().toLowerCase()),
    password:z.string()
})

