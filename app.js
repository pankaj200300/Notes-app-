const p = document.getElementById("addNoteBtn");
p.addEventListener("click",(event)=>
{
    //target element jisme add karna hai 
    const target = document.getElementById("notesContainer");

    //creating element first 
    const ele1=document.createElement("div");
    ele1.classList="note";

    //Create Second Element 
    const ele2=document.createElement("div");
    ele2.classList="note-body";

    ele2.innerHTML=document.getElementById("noteTitle").value + "\n"+document.getElementById("noteBody").value;

    //append that second element to ele1
    ele1.append(ele2);

    //create button
    const ele3=document.createElement("div");
    ele3.classList="note-actions"
    const btn=document.createElement("button");
    btn.innerHTML="Delete";
    btn.classList="delete";
    ele3.append(btn);
    //append button 
    ele1.append(ele3);



    //append 
    target.append(ele1);

    btn.addEventListener("click",()=>{
        ele1.remove();
    })

    document.getElementById("noteTitle").value="";
    document.getElementById("noteBody").value="";
});

document.getElementById("clearBtn").addEventListener("click",()=>{
    document.getElementById("noteTitle").value="";
    document.getElementById("noteBody").value="";
})