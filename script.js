const api_url = "https://69351639fa8e704dafbcd6de.mockapi.io/raceta/api/v10/raceta"
const carsDiv = document.querySelector(".cars");
const btn = document.querySelector("button");
// evet - onchane , onclik
btn.addEventListener("click", ()=>{
    window.location.href="form.html"
})


fetch(api_url)
    .then((Response) => Response.json())
    .then(cars => {
        console.log(cars);
        for (const car of cars) {
            carsDiv.innerHTML += `
         <div class="raceta">
         <img src="${car.image}" alt=""/>
         <h2>${car.name}</h2>
        
         </div>`
        }

    })