console.log("Hello")

const myHeading=document.querySelector("h1");

myHeading.textContent = "Hello World New 123";

const button=document.querySelector("button");
button.addEventListener('click',async()=>{
Notification.requestPermission().then((result) => {
    if (result === "granted") {
      //randomNotification();
      console.log("Hello World123123");
      
      try {
      	console.log(Notification.permission);
  		new Notification("Test", { body: "Hello Ankit 123123" });
	} catch (err) {
		console.log("asadasdasdasdasda");
  	console.error("Notification error:", err);
	}
      //new Notification("Hi there!", { body: "It finally works 🎉" });
    }
  });
});

//const button = document.getElementById("notifications");
//button.addEventListener("click", () => {
  Notification.requestPermission().then((result) => {
    if (result === "granted") {
      //randomNotification();
      console.log("Hello World123123");
      
      try {
      	console.log(Notification.permission);
  		new Notification("Test", { body: "Hello Ankit" });
	} catch (err) {
		console.log("asadasdasdasdasda");
  	console.error("Notification error:", err);
	}
      //new Notification("Hi there!", { body: "It finally works 🎉" });
    }
  });
//});

function randomNotification() {

	var data = 'Hello ankit';
  const options = {
    body: data,
  };
  new Notification("Cow cow");
  //setTimeout(randomNotification, 30000);

  console.log("loaded randomNotification")
}

