const form = document.querySelector("form")

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = event.target
    const newCar = {
        name: formData.name.value,
        image: formData.image.value,
        price: formData.price.value,
        color: formData.color.value
    }
    console.log("work", newCar);
    createCar(newCar)


})
function createCar(car) {
    fetch("https://69351639fa8e704dafbcd6de.mockapi.io/raceta/api/v10/raceta", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(car)
    })
        .then(res => res.json())
        .then(car => {
            console.log(car);
            window.location.href = "index.html"

        })
}