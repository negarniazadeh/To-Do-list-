function showtab(){
  let buttons = document.querySelectorAll(".buttons");
  let contents = document.querySelectorAll(".contents");

  buttons.forEach(btn =>{
    btn.addEventListener("click",()=>{

      buttons.forEach(b => b.classList.remove("active"));

      contents.forEach(c => c.style.display = "none");

      btn.classList.add("active");

      let data = btn.getAttribute("data-tab");
      let content = document.getElementById(data);
      content.style.display = "block";
    });
  });
}

function getworks(){
  return JSON.parse(localStorage.getItem("works")) || [];
}

function getdoneworks(){
  return JSON.parse(localStorage.getItem("doneworks")) || [];
}
function saveworks(works){
  localStorage.setItem("works", JSON.stringify(works));
}
function savedoneworks(doneworks){
  localStorage.setItem("doneworks", JSON.stringify(doneworks));
}

function saveworksfrominput(){
  let works = getworks();

  let newtodo = document.getElementById("addtodo").value.trim();
  if (newtodo === "") return;

  let newworks = {
    id : Date.now(),
    title : newtodo
  } 
  works.push(newworks);
  saveworks(works);
  document.getElementById("addtodo").value="";
  rendertodos();
}

function rendertodos(){
  let works = getworks();

  let todolist = document.getElementById("todolist");
  todolist.innerHTML="";

  works.forEach(work =>{
    let litodo = document.createElement("div");
    litodo.className="litodo";
    litodo.innerHTML =`
    <div class="litext">
    <button class="done" id="done" onclick="done(${work.id}, this)"> <i class="fa-solid fa-check" style="opacity:0;"></i></button>
    <p>${work.title}</p>
    </div>
    <button class="edit" id="edit" onclick="edit(${work.id})"><i class="fa-solid fa-pen-to-square"></i></button>
    `

    todolist.appendChild(litodo);
  });
}

function renderdone(){
  let doneworks = getdoneworks();
  let donelist = document.getElementById("done-list");
  donelist.innerHTML = "";

  doneworks.forEach(work => {
    let lidone = document.createElement("div");
    lidone.className = "lidone";
    lidone.innerHTML = `
      <p>${work.title}</p>
      <button class="delet" onclick="deletdone(${work.id})"><i class="fa-solid fa-trash"></i></button>
    `;
    donelist.appendChild(lidone);
  });
}

function done(id , btn){
  let check = btn.querySelector("i");
  check.style.opacity="1";

  btn.classList.add("clicked");

  setTimeout(()=>{
     let works = getworks();
  let doneworks = getdoneworks();

  let work = works.find(w => w.id === id);
  if (!work) return;

  works = works.filter(w => w.id !== id)
  doneworks.push(work);
 
  saveworks(works);
  savedoneworks(doneworks);

  rendertodos();
  renderdone();
  },500);
}

function edit(id){
  let works = getworks();
  let work = works.find(w => w.id === id);
  if (!work) return;

  let newtitle = prompt("add your new to do ", work.title);

  if (newtitle !== ""){
    work.title = newtitle;
    saveworks(works);
    rendertodos();
  }
  else{
    alert("enter correct information!");
  }

}
function deletdone(id){
  let doneworks = getdoneworks();
  let done = doneworks.find(d => d.id === id);

  if(confirm(`Do you want to delete ${done.title} compeleted task?`)){
     doneworks = doneworks.filter(w => w.id !== id);
  savedoneworks(doneworks);
  renderdone();
  }
}


rendertodos();
renderdone();
showtab();