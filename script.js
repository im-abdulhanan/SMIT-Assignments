//Task 1: Change Text Using JavaScript
let heading = document.getElementById("heading");
heading.innerText = "Welcome to JavaScript DOM"


//Task 2: Change Paragraph Text on Button Click
let para = document.getElementById("para");
function changePara(){
    para.innerText = "Paragraph text changed!"
};

//Task 3: Change Background Color on Button Click
let btn = document.getElementById("btn");
let body = document.body;
btn.addEventListener("click",()=>{
    if(body.classList.contains("light")){
        body.classList.add("dark")
        body.classList.remove("light")
    }else{
       body.classList.add("light")
       body.classList.remove("dark")
    };
});

//Task 4: Show Alert Message on Button Click
let btnDOM = document.getElementById("dom-btn");
btnDOM.addEventListener("click",()=>{
    alert("DOM is working!!")
})

//Task 5: Update Text Using Input Field
let input = document.getElementById("input");
let inputBtn = document.getElementById("input_btn");
let inputPara = document.getElementById("input_para");

inputBtn.addEventListener("click",()=>{
    inputPara.innerText = input.value;
})
