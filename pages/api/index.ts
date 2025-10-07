



const handeler=(req,res)=>{
    console.log('request metod=>',req.method)
    console.log('body=',req.body)
    return res.json('hello api back next!');

};

export default handeler