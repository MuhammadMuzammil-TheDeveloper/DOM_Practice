
let btn = document.getElementById('btn')
let heading = document.getElementById('heading')
btn.addEventListener('click', function () {
    heading.innerHTML = 'hellllllllll'
})


let btn1 = document.getElementById('btn1')
let btn2 = document.getElementById('btn2')
let parentList = document.getElementById('parentList')
let parentContainer = document.getElementById('parentContainer')
let listBtn = document.getElementById("listBtn")
listBtn.addEventListener('click', function () {
    if(parentContainer.style.display == 'none'){
        parentContainer.style.display = 'block'
        listBtn.innerHTML = 'Hide List'
    }
    else{
        parentContainer.style.display = 'none'
        listBtn.innerHTML = 'Show List' 
    }

})
let li = document.getElementsByTagName('li')
btn1.addEventListener('click', function() {
    // console.log(li)
    let newList = prompt("Enter a List Item")
    parentList.innerHTML += `<li> ${newList}</li>`
    console.log('working ...')
})
btn2.addEventListener('click', function(){
    parentList.innerHTML = ""
})