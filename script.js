console.log("JS loaded");

document.getElementById("askPermission").addEventListener("click", () => {
    console.log("Button clicked");

    Notification.requestPermission().then((permission) => {
        console.log("Permission = ", permission);
        alert("Permission: " + permission);
    });
});

document.getElementById("showNotification").addEventListener("click", () => {
    if (Notification.permission === "granted") {

        new Notification("Hello!", {
            body: "Have a Great Day!",
            icon: "https://cdn-icons-png.flaticon.com/512/1827/1827370.png"
        });

    } else {
        alert("Please allow notification permission first.");
    }
});

