import users from '@/data/db'


const handeler=(req,res)=>{
  const {id}=req.query
     switch(req.method){
        case "GET":{
            const user =users.find((user)=>user.id==id)
            console.log(req.query,user)
            if(user){return res.json(user)}else{
                
                return res.status(404).json({message:"user not fon"})

            }
    
        }
        case "POST":{
            console.log('request body =>',req.body)
            const{username,email,age,id}=req.body;
            users.push({
                username, email, age,
                id
            })
            res.json({message:"user registered successfully",data:users}) 
            break;
        } 
    }
}
export default handeler