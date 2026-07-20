
let input = document.querySelector('input')
let text = document.querySelector('textarea')
let btn = document.querySelector('button')
let container = document.querySelector('.container')

btn.addEventListener('click', ()=>{

    //creare la data di publicazione
    let date = new Date()
    let formaDate = date.toLocaleDateString()


    if(input.value == '' && text.value == ''){
        alert('i campi sono vuoti, non puoi creare il tuo articolo')
    }else{
        let div = document.createElement('div')
        //dare uno style
        div.style.backgroundColor = '#b3b3b3'
        div.style.padding = '20px'
        div.style.margin = '20px'
        div.style.border = '2px solid black'
        div.innerHTML = `<h2>${input.value}</h2> <p>${text.value}</p>  <i>${formaDate}</i>`
        container.appendChild(div)
        //rassegnare il valore agl input

        input.value =''
        text.value =''
    }
})