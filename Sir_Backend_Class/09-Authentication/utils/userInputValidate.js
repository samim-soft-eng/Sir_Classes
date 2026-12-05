const joi= require("joi")

const registrationValid =async(req,res,next)=>{
    const validSchema=joi.object({
        name:joi.string().min(4).max(20).required(),
        email:joi.string().email().required(),
        password:joi.string().min(4).max(20).alphanum().required(),

    })
    const {error,validate} = validSchema.validate(req.body)
    if(error){
        return res.status(401).json({
            message:"Please valid input",
            error:error
        })
    }

    next()
}

const loginValid =async(req,res,next)=>{
    const validSchema=joi.object({
        email:joi.string().email().required(),
        password:joi.string().min(4).max(20).alphanum().required(),

    })
    const {error,validate} = validSchema.validate(req.body)
    if(error){
        return res.status(401).json({
            message:"Please valid input"
        })
    }

    next()
}

module.exports={registrationValid,loginValid}