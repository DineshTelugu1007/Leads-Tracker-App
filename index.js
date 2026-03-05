 import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js"
import { getDatabase,
           ref,
           push,
          onValue,
         remove } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-database.js"

      const firebaseConfig = {
    apiKey: "AIzaSyBMxuSUsBbu-D5GRk_u34BOoW7sRBAySr4",
    authDomain: "leads-tracker-app-f8341.firebaseapp.com",
    databaseURL: "https://leads-tracker-app-f8341-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "leads-tracker-app-f8341",
    storageBucket: "leads-tracker-app-f8341.firebasestorage.app",
    messagingSenderId: "752388513524",
    appId: "1:752388513524:web:7fb902d2ca1ec8e37848a1"
  };


const app = initializeApp(firebaseConfig);
const database = getDatabase(app)
const referenceInDB = ref(database,"leads")


const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const deleteBtn = document.getElementById("delete-btn")




function render(leads) {
    let listItems = ""
    for (let i = 0; i < leads.length; i++) {
        listItems += `
            <li>
                <a target='_blank' href='${leads[i]}'>
                    ${leads[i]}
                </a>
            </li>
        `
    }
    ulEl.innerHTML = listItems
}

onValue(referenceInDB,function(snapshot){
    const snapshotDoesExist = snapshot.exists()
    if(snapshotDoesExist){
       const snapshotValues = snapshot.val()
       const leads = Object.values(snapshotValues)
       render(leads)
    }
})
deleteBtn.addEventListener("dblclick", function() {
    remove(referenceInDB)
    ulEl.innerHTML = ""
})

inputBtn.addEventListener("click", function() {
    push(referenceInDB, inputEl.value)
    inputEl.value = ""  
})