function add(){
    let elements=document.querySelector(".elements")
    let newElement=document.createElement("h1");
    newElement.classList.add("text")
    newElement.textContent="Bu yangiz h1 element";

    let red=document.querySelector(".red").value;
    let green=document.querySelector(".green").value;
    let blue=document.querySelector(".blue").value;
    newElement.style.backgroundColor=`rgb(${red},${green},${blue})`;
    elements.appendChild(newElement);
}