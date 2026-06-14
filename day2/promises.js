let promises=new Promise(
    //callback function
    (resolve,reject)=>{
        let tmrolaghitaraJhardinxu=true;
        if(tmrolaghitaraJhardinxu){
             resolve("")

        }else{
            reject("malai maaf gardeu, maile tara jharna sakina")

        }
    }

)
//here in traditional way of hanfdling promise ,callback hell problems occurs
let kasamkhau=()=>{
    promises.then(
        (data)=>{
            console.log("success:",data)
        }
    ).catch(
        (e)=>{
            console.log("Error:",e)
        }
    ).finally(
        ()=>{
            console.log("k garnay runay ki hasnay")
        }
    )

}
kasamkhau()

//callback hell problems solution: async & await make code looks like syncronous programming .But actully is asynchronous programming
let kasamkhauwithAsyncAndAwait=async()=>{
    console.log("starting async function")
    //exception handling or error handling with try and catch block
    try{
        let result = await promises
        if(result==""){
            throw"tmile promise nai khako xaina"
        }
        console.log("aftet promise:", result)
    } catch(e){
        console.log("error on async/await: ", e)
} finally{
    console.log("finally called")
}    

}
kasamkhauwithAsyncAndAwait()
