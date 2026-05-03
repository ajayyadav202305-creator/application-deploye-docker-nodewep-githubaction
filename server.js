const express = require("express")
const app = express()
const cors = require("cors")

app.use(cors())

app.get("/hello",(req,res)=>{
    return res.status(200).send({status:true, message:"hello world Ajay yadav"})
})
app.get("/", async(req, res )=>{
     try {
     const getdata =  await fetch("https://jsonplaceholder.typicode.com/todos")
      let response =  await getdata.json()
       console.log(response)

      const searchdata = req.query.search
        if(searchdata){
            response=response.filter(item=>
                item.title.toLowerCase().includes(searchdata.toLowerCase())
                
            )

        }
      const page = parseInt(req.query.page) ||0
      const limit  = parseInt(req.query.limit) ||10
      const startIndex = page*limit
      const endIndex = (page+1)*limit
      const result = {}
      result.dataItems = response.slice(startIndex,endIndex)
      result.totalItem = response.length
      result.totalPage = Math.ceil(response.length/limit)
      result.cuurentPage = page
      return res .status(200) .send({status:true , message:"data get successfully" , data:result})
     } catch (error) {
        return res .status(500) .send({status:false, message:error.message})
     }

})

module.exports=[{name:"ajay",rahul:"vijay"}]
// app.listen(8080,()=>{
// console.log("server is  running on 4000")
// })

app.listen(8080, '0.0.0.0', () => {
  console.log("Server running");
});
