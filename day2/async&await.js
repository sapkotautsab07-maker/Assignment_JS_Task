let fetchAllUsers=async()=>{
    //https://jsonplaceholder.typicode.com/users
    try{
        let response = await fetch("https://jsonplaceholder.typicode.com/users")
        let data = await response.json()
        console.log("all users:",data)

    }catch(e){
        console.log("error in fetching users")


    }finally{
        console.log("after fetching all users")
    }
}
fetchAllUsers()