const url = `https://api.currencyapi.com/v3/latest?apikey=cur_live_CEQZ9BI3W0gKHoHbJAXvTbtL3bykBb0dmRvbZwog`;

//Fetch Data
async function getData() {
    let x = await fetch(url)
    let response = await x.json()
    data = response.data
    return data
}

//select option filler
async function listfiller(keys) {
    let htmlstring1 = ""
    let htmlstring2 = ""
    for (const element of keys) {
        if (element == "USD") {
            htmlstring1 = htmlstring1 + `<option value="${element}" Selected>${element}</option>\n`
        }
        else {
            htmlstring1 = htmlstring1 + `<option value="${element}">${element}</option>\n`
        }

        if (element == "INR") {
            htmlstring2 = htmlstring2 + `<option value="${element}" Selected>${element}</option>\n`
        }
        else {
            htmlstring2 = htmlstring2 + `<option value="${element}">${element}</option>\n`
        }
    }
    document.querySelector("#cont1").innerHTML = htmlstring1
    document.querySelector("#cont2").innerHTML = htmlstring2
}

//main
async function main() {
    let data = await getData()
    let keys = Object.keys(data)
    await listfiller(keys)

    document.querySelector("#ER").addEventListener("click", () => {
        document.querySelector(".topbox").innerHTML = `<h1>EXCHANGE RATES</h1>`


        let htmlstring = ""
        for (let key in data) {
            let info = data[key]
            htmlstring = htmlstring + `<p>Country: ${info.code}, Value: ${info.value}</p>`
        }

        document.querySelector(".box").innerHTML = htmlstring

    })

    document.querySelector("#AB").addEventListener("click", () => {
        document.querySelector(".topbox").innerHTML = `<h1>WHY ?</h1>`
        document.querySelector(".box").innerHTML = `<h1>IT IS A DEVCOM PROJECT</h1>
        <h2>The project was created as a recruitment assignment for DevCom. I want to be a part of IITB's Developer Community as it can provide me MANY opportunities to learn. AND OFC I AM A TECH ENTHUSIASTT!!<br> HOPE YOU LIKED THE PAGE</h2>`
    })

    document.querySelector("#CT").addEventListener("click", () => {
        document.querySelector(".topbox").innerHTML = `<h1>ABOUT ME</h1>`
        document.querySelector(".box").innerHTML = `<h1>HELLO MYSELF CHIRAG GUPTA</h1>\n<h2>gmail: <a href="24b0618@iitb.ac.in" target="_blank">24b0618@iitb.ac.in</a></h2>\n<h2>contact: 8630514767</h2>\n<h2>instagram: <a href="https://www.instagram.com/chirraggupta/" target="_blank">@chirraggupta</a></h2>`
    })



    document.querySelector(".convertbtn").addEventListener("click", () => {
        const fromCurr = document.querySelector("#cont1").value
        const toCurr = document.querySelector("#cont2").value
        const amount = document.querySelector(".input").value

        if (!amount || amount <= 0) {
            alert("Please enter a valid amount.")
            return
        }
        let v1 = data[fromCurr].value
        let v2 = data[toCurr].value
        let output = (amount * v2) / v1
        document.querySelector(".output").innerHTML = output
        document.querySelector(".rate").innerHTML = `1${fromCurr} = ${v2 / v1}${toCurr}`
        document.querySelector(".bestcurr").innerHTML = ""

    })

    document.querySelector(".exchangebtn").addEventListener("click", () => {
        let fromCurr = document.querySelector("#cont1").value
        let toCurr = document.querySelector("#cont2").value

        let v1 = data[fromCurr].value
        let v2 = data[toCurr].value

        let cont1 = document.querySelector("#cont1")
        cont1.value = toCurr
        let cont2 = document.querySelector("#cont2")
        cont2.value = fromCurr

        document.querySelector(".output").innerHTML = ""
        document.querySelector(".rate").innerHTML = ""
        document.querySelector(".bestcurr").innerHTML = ""
    })


    // bonus part (sorry didnot have time for css so had to push output in alert)
    document.querySelector(".bestconvertbtn").addEventListener("click", () => {
        const fromCurr = document.querySelector("#cont1").value
        const toCurr = document.querySelector("#cont2").value
        const amount = document.querySelector(".input").value

        let v1 = data[fromCurr].value
        let v2 = data[toCurr].value
        let bestrate = (1 * v2) / v1
        let bestcurr = document.querySelector("#cont2").code
        let val=[]
        for (const key in data) {
            let btwcurr = data[key].code
            let v3 = data[key].value
            let con1 = (1 * v3) / v1
            let newout = (con1 * v2) / v3
            if (newout > bestrate) {
                bestrate = newout
                bestcurr = btwcurr
            }
            val.push({code: btwcurr, rate:newout})
        }
        val.sort((a,b)=>b.rate-a.rate)
        let i =0
        for (const item of val) {
            alert(` (${i+1}) is Best Currency ${item.code} with rate as 1${fromCurr} = ${item.rate} ${toCurr}`)  
            if (i==2) {
                break
            }
            i += 1
        } 

        let bestoutput = amount * val[0].rate
        document.querySelector(".output").innerHTML = bestoutput
        document.querySelector(".bestcurr").innerHTML = `The best Mid Currency to convert is ${val[0].code}`
        document.querySelector(".rate").innerHTML = `Best Rate: 1${fromCurr} = ${val[0].rate}${toCurr}`
    })

}

main()


document.querySelector("#CC").addEventListener("click", () => {
    document.querySelector(".topbox").innerHTML = `<h1>CURRENCY CONVERTER</h1>`
    const mainhtml = `<div class="innerbox">
        <div class="innerupper">
            <div class="rate"></div>
            <div class="bestcurr"></div>
            <input type="number" class="input" id="curr1">
            <p class="equalsto"> = </p>
            <p type="number" class="output" id="curr2"></p>
        </div>
        <div class="innerlower">
            <div class="inputholders">
                <select name="Country1" class="country" id="cont1"></select>
            </div>
            <button class="exchangebtn">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 17" aria-hidden="true" class="excimg">
                        <path fill="currentColor" fill-rule="evenodd" d="M11.726 1.273l2.387 2.394H.667V5h13.446l-2.386 2.393.94.94 4-4-4-4-.94.94zM.666 12.333l4 4 .94-.94L3.22 13h13.447v-1.333H3.22l2.386-2.394-.94-.94-4 4z" clip-rule="evenodd"></path>
                </svg>
            </button>
            <div class="inputholders">
                <select name="Country2" class="country" id="cont2"></select>
            </div>
            <div class="convertbuttons">
                    <button class="convertbtn">CONVERT</button>
                    <button class="bestconvertbtn">BESTCONVERT</button>
            </div>
        </div>
    </div>`
    document.querySelector(".box").innerHTML = mainhtml
    main()
})