function updateDateTime() {
    let now = new Date();

    let day = String(now.getDate()).padStart(2, '0');
    let month = String(now.getMonth() + 1).padStart(2, '0');
    let year = now.getFullYear();

    let hours = String(now.getHours()).padStart(2, '0');
    let minutes = String(now.getMinutes()).padStart(2, '0');
    let seconds = String(now.getSeconds()).padStart(2, '0');




    let dateTime = day + "/" + month + "/" + year + " " +
                   hours + ":" + minutes + ":" + seconds;

    document.getElementById("datetime").innerText = dateTime;
}

setInterval(updateDateTime, 1000);
updateDateTime();
vbnm,./