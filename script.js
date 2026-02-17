
// http://api.weatherapi.com/v1/current.json?key=2b9a211e821b4bd4abb85525251012&q=Bengaluru&aqi=no


const tempField = document.querySelector(".temp");
const locField = document.querySelector(".time_location p")
const dateField = document.querySelector(".time_location span")
const conditionField = document.querySelector(".condition p")
const searchField = document.querySelector(".search_area")
const form = document.querySelector('form')

form.addEventListener('submit', searchForLocation)
let target = 'Mumbai'
const fetchResults = async () =>{
    let url = `http://api.weatherapi.com/v1/current.json?key=2b9a211e821b4bd4abb85525251012&q=${target}&aqi=no`
    const res = await fetch(url)
    const data = await res.json()
    console.log(data)
    let locationName = data.location.name 
    let time = data.location.localtime
    let temp = data.current.temp_c
    let condition = data.current.condition.text

    updateDetails(temp, locationName, time, condition)
}

function updateDetails(temp, locationName, time, condition){
    tempField.innerHTML = temp
    locField.innerHTML = locationName
    dateField.innerHTML = time
    conditionField.innerHTML = condition

}

function searchForLocation(e){
    e.preventDefault()
    target = searchField.value 

    fetchResults(target)
}
fetchResults(target)