let nav = document.querySelector("nav")
let dark = document.querySelector("#dark")
let web = document.querySelector("#web")
let main = document.querySelector("main")
let card_t = document.querySelector("#card_t")
let form = document.querySelector(".form")
let ism = document.querySelector("#ism")
let familia = document.querySelector("#familia")
let telefon = document.querySelector("#telefon")
let email = document.querySelector("#email")
let malumot = document.querySelector("#malumot")
let qosh = document.querySelector("#qosh")
let card_div = document.querySelector(".card_div")
let contacts = document.querySelector(".contacts")
let box2 = document.querySelector(".box2")
let ins = document.querySelector("#ins")
let lupa = document.querySelector("#lupa")
let contakt = document.querySelector("#contakt")
let body = document.querySelector("body")
let i1 = document.querySelector(".i1")
let i2 = document.querySelector(".i2")
let i3 = document.querySelector(".i3")
let i4 = document.querySelector(".i4")
let h4 = document.querySelector(".contact_div h4")
let p = document.querySelector(".contact_div p")
let rass = document.querySelector(".card_top img")
let div =  document.querySelector("#div")
let ras2 = document.querySelector(".img1")
let xbutton = document.querySelector(".x")
let dbutton = document.querySelector(".d")










dark.addEventListener("click", function(e){
    nav.classList.toggle("nv")
    form.classList.toggle("from")
    ism.classList.toggle("ismm")
    main.classList.toggle("mayn")
    dark.classList.toggle("veb")
    web.classList.toggle("veb")
    card_t.classList.toggle("kard_t")
   qosh.classList.toggle("qow")
    familia.classList.toggle("ismm")
    telefon.classList.toggle("ismm")
    email.classList.toggle("ismm")
    malumot.classList.toggle("ismm")
    card_div.classList.toggle("cardd")
    contacts.classList.toggle("cardd")
    lupa.classList.toggle("lupaa")
    ins.classList.toggle("inpp")
    contakt.classList.toggle("kon")


    if(main.classList.contains("mayn")){
      dark.textContent = "Kun rejimi 🌞"
    }else{
      dark.textContent = "Tun rejimi 🌙"
    }
})

dark.addEventListener("click", function(e) {
  document.body.classList.toggle("dark");
});



i1.addEventListener("click", function(){
  i1.classList.toggle("fa-solid")
})
i2.addEventListener("click", function(){
  i2.classList.toggle("fa-solid")
})
i3.addEventListener("click", function(){
  i3.classList.toggle("fa-solid")
})
i4.addEventListener("click", function(){
  i4.classList.toggle("fa-solid")
})


qosh.addEventListener("click", function(){
  let ismi = ism.value
  let familiya = familia.value
  let telefoni = telefon.value
  let emaili = email.value
  let malumoti = malumot.value



  h4.textContent = ismi + "  " + familiya
  p.textContent = telefoni


})

rass.addEventListener("click", function(){
     div.classList.add("web")
     ras2.style.display = "block"
     xbutton.style.display = "block"
      dbutton.style.display = "block"

})
console.log();


xbutton.addEventListener("click", function(){
  div.classList.remove("web")
  ras2.style.display = "none"
  xbutton.style.display = "none"
  dbutton.style.display = "none"
})







dbutton.addEventListener("click", function(){
   div.classList.remove("web")
  ras2.style.display = "none"
  xbutton.style.display = "none" 
  dbutton.style.display = "none"    
})

