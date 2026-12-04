const button = document.getElementById("toggleBtn");
const icon = document.getElementById("icon");

const savedTheme = localStorage.getItem("theme");

if(savedTheme === "dark"){
    document.body.classList.add("dark");
    icon.textContent = "☀️";
}

button.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const darkMode =
        document.body.classList.contains("dark");

    if(darkMode){
        icon.textContent = "☀️";
        localStorage.setItem("theme","dark");
    }else{
        icon.textContent = "🌙";
        localStorage.setItem("theme","light");
    }

});