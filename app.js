
let btn = document.getElementById('btn')
let heading = document.getElementById('heading')
btn.addEventListener('click', function () {
    heading.innerHTML = 'hellllllllll'
})

let parentList = document.getElementById('parentList')
let parentContainer = document.getElementById('parentContainer')
let listBtn = document.getElementById("listBtn")
listBtn.addEventListener('click', function () {
    parentContainer.style.display ='block'
    listBtn.innerHTML='list disappear';
    listBtn.id= 'disappear'

})
let disappear = document.getElementById('disappear')
disappear.addEventListener('click', function(){
    parentContainer.style.display = 'none'
    disappear.innerHTML='Show list';
    disappear.id= 'listBtn'
})
console.log(parentList)