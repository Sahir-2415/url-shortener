import {nanoid} from 'nanoid'

const generateSlug = ()=>{
    return nanoid(8);
}

export default generateSlug;

// generateSlug will be called whenever we need a new random link for the big link