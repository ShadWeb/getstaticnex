import users from '@/data/db'

//getstaticnex/pages/api/users/index.ts
const handeler=(req,res)=>{
    console.log(req.method)
     switch(req.method){
        case "GET":{
     res.json(users);
    break;
        }
        case "POST":{
            console.log('request body =>',req.body)
            const{username,email,age,id}=req.body;
            users.push({
                username, email, age,
                id
            })
            res.status(201).json({message:"user registered successfully",data:users}) 
            break;
        }  case "PUT":{
            res.json({message:"user REPLASE successfully"}) 
            break;
        }  case "DELETE":{
            res.json({message:"user DELETE successfully"}) 
            break;
        }default:{
       res.json({message:"welcome to users page "}) 
        }

     }


};

export default handeler