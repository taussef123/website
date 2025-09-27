
const getUserName=document.querySelector("#user") as HTMLInputElement;

const formSubmit=document.querySelector("#form") as HTMLFormElement;

const main_container=document.querySelector(".main_container") as HTMLElement;


// lets define the contract of an object


interface UserData{
    id:number;
    login:string;
    avatar_url:string;
    location:string;
    url:string;
}


// default fun call
 async function myCustomFetcher<T>(url:string,options?:RequestInit):Promise<T>{
   const response = await fetch(url,options)
   if(!response.ok){
       throw new Error(`Network response was not ok - status:${response.status}`)
   }
   const data= await response.json()
   console.log(data);
   
   return data
}

// display the card UI

const showResultUI =(singleUser:UserData)=>{
    const{avatar_url,login,url}=singleUser
    main_container.insertAdjacentHTML(
       "beforeend",

       `
       <div class="card">
        <img src="${avatar_url}" alt="${login}"/>
        <hr/>
        <div class="card-footer">
        <img src="${avatar_url}" alt="${login}"/>
        <a href="${url}">Github</a>
        </div>
        </div>
       `
    )

}

function fetchUserData(url:string){
   myCustomFetcher<UserData[]>(url,{}).then((userInfo)=>{
    for(const singleUser of userInfo){
        showResultUI(singleUser);
    }
   })
}


fetchUserData("https://api.github.com/users");

// let perform search 

formSubmit.addEventListener("submit",async(e)=>{
    e.preventDefault()

    const searchTerm=getUserName.value.toLowerCase()

    try{
        const url="https://api.github.com/users";

        const allUserData=await myCustomFetcher<UserData[]>(url,{})

        const matchingUser=allUserData.filter((user)=>{
          return user.login.toLowerCase().includes(searchTerm)
        });
       
        // this is for cleaning the previous data
        main_container.innerHTML=""
         if(matchingUser.length===0){
            main_container?.insertAdjacentHTML(
                "beforeend",
                `<p class="empty-msg">No matching users found.</p>`
            )
         }else{
              for(const singleUser of matchingUser){
                showResultUI(singleUser)
              }
         }
    } catch(error){
        console.log(error);
        
    }
})