// Revenue Line Chart

const revenueChart = document.getElementById("revenueChart");

new Chart(revenueChart, {
    type: "line",

    data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],

        datasets: [{
            label: "Revenue",
            data: [12000, 18000, 15000, 22000, 28000, 32000],

            borderColor: "#2563eb",
            backgroundColor: "rgba(37,99,235,0.2)",

            fill: true,
            tension: 0.4,
            borderWidth: 3,
            pointRadius: 5,
            pointBackgroundColor: "#2563eb"
        }]
    },

    options: {
        responsive: true
    }

});



// Sales Bar chart

const salesChart = document.getElementById("salesChart");

new Chart(salesChart, {

    type: "bar",

    data: {

        labels: ["Mon","Tue","Wed","Thu","Fri","Sat"],

        datasets: [{

            label: "Sales",

            data: [35,55,40,70,60,85],

            backgroundColor: [
                "#3b82f6",
                "#10b981",
                "#f59e0b",
                "#ef4444",
                "#8b5cf6",
                "#06b6d4"
            ],

            borderRadius: 8

        }]
    },

    options: {
        responsive: true
    }

});

// Sidebar Active Menu

const menuItems = document.querySelectorAll(".menu li a");

menuItems.forEach(item => {

    item.addEventListener("click", function(){

        menuItems.forEach(link => {
            link.classList.remove("active");
        });

        this.classList.add("active");

    });

});

// Card Hover Animation

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";
        card.style.transition = ".3s";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});
// Welcome Messages

window.onload = () => {

    console.log("Welcome to Company Dashboard");

};


// Live Time

const profileText = document.querySelector(".profile span");

function updateTime(){

    const now = new Date();

    profileText.innerHTML =
    "Welcome | " +
    now.toLocaleTimeString();

}

setInterval(updateTime,1000);

updateTime();


// Search Box

const searchBox = document.querySelector(".search-box");

searchBox.addEventListener("keydown", function(event){

    if(event.key === "Enter"){

        const value = this.value.toLowerCase().trim();

        if(value.includes("dashboard")){
            document.getElementById("dashboard").scrollIntoView({behavior:"smooth"});
        }
        else if(value.includes("card") || value.includes("revenue") || value.includes("sales") || value.includes("customer")){
            document.getElementById("cards").scrollIntoView({behavior:"smooth"});
        }
        else if(value.includes("chart") || value.includes("analytics")){
            document.getElementById("charts").scrollIntoView({behavior:"smooth"});
        }
        else if(value.includes("order") || value.includes("table")){
            document.getElementById("orders").scrollIntoView({behavior:"smooth"});
        }
        else{
            alert("No matching section found.");
        }

    }

});


// Notification

const bell = document.querySelector(".notification");

if (bell) {

    bell.addEventListener("click", function () {

        alert("No new notifications!");

    });

}