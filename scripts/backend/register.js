document.getElementById('form-cadastro').addEventListener("submit", async function (event) {

    const name = document.getElementById("name-input").value
    const phone = document.getElementById("phone-input").value
    const email = document.getElementById("email-input").value
    const cpf = document.getElementById("cpf-input").value
    const weight = document.getElementById("weight-input").value
    const age = document.getElementById("age-input").value
    const password = document.getElementById("password-input").value
    let bloodType = document.getElementById("blood-input").value

    if (!bloodType) bloodType = null

    try {
        const respose = await fetch("http://localhost:3000/auth/register", {
            method: "POST",
            headers: {
                "content-Type": "Application/json"
            },
            body: JSON.stringify({ name, phone, email, cpf, weight, age, password, bloodType })
        })

        const data = respose.json()

        if (!respose.ok) {
            alert("Aconteu um Erro: " + respose.status + "Erro:" + data.menssage)
            return
        }

        alert("Cadastro Realizado")


    } catch (e) {
        console.log(e)
    }
})