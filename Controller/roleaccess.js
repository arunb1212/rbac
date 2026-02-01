

// for admin

export const admin=async(req,res)=>{
    return res.status(200).json({message:"welcome back admin"})
}


// for manager

export const manager=async(req,res)=>{
    return res.status(200).json({message:"welcome back manager"})
}


// user

export const user=async(req,res)=>{
    return res.status(200).json({message:"welcome back user"})
}