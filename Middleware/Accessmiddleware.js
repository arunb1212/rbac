

export const authorize=(...role)=>{
       return(req,res,next)=>{
      const userRole=req.user.role
        if(!role.includes(userRole)){
            return res.status(401).json({message:`Unauthorized Access, you are ${userRole}`})
        }
        next()
       }
}