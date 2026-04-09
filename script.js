// A function to greet the user by name
function greetUser(){
//get the input
    var name = document.getElementById("userName").value;
    //get the output
    var output=document.getElementById("greetOutput");
    
    //creat if-else statement to check input
    if (name !== ""){
    	output.innerHTML = "Hello "+name+"! Welcome to BUNNAH Café.";
    }else{
    	output.innerHTML= "Please enter your name.";
     }
}
// Recommend a drink and a dessert pairing
function recommendDrink() {
  var choice = document.getElementById("drinkChoice").value;
  var output = document.getElementById("drinkOutput");
  var message = "";

  if (choice === "Traditional Yemeni Coffee") {
    message = "☕ A timeless classic—savor it with a whisper of cardamom. We suggest pairing it with <strong>Bint Al Sahn</strong>.";
  } else if (choice === "Qishr") {
    message = "🌾 Light and aromatic—enjoy with a hint of cinnamon. Best complemented by our <strong>Masoub</strong>.";
  } else if (choice === "Yemeni Mocha") {
    message = "🍫 Rich and indulgent—let the chocolate envelop you. Try it alongside <strong>Khalet Al Nahl</strong>.";
  } else if (choice === "White Coffee") {
    message = "🥛 Silky and smooth—perfectly mild. Enhance the moment with a slice of <strong>Bint Al Sahn</strong>.";
  } else {
    message = "✨ Select a drink above to receive our elegant recommendation and a dessert pairing.";
  }

  output.innerHTML = message;
}

    //let the user rate the dessert from 1-5
function rateDessert() {
    var dessert = document.getElementById("dessertChoice").value;
    var rating = document.getElementById("dessertRating").value;
    var output = document.getElementById("dessertOutput");

    if (dessert === "") {
        output.innerHTML = "Please select a dessert before rating.";
    } else if (rating === "") {
        output.innerHTML = "Kindly choose a rating between 1 and 5 to guide our pastry artisans.";
    } else {
        output.innerHTML = "⭐ You rated <strong>" + dessert + "</strong> " + rating + "/5. Thank you for sharing your refined taste!";
    }
}
//opening hours
function showHours() {
  var output = document.getElementById('hoursOutput');
  output.innerHTML = "<em>Mon–Fri</em>: 7 AM–7 PM<br> <em>Sat–Sun</em>: 8 AM–8 PM";
}
//appers as soon as the page loads
window.onload = function() {
  var button;

  button = document.getElementById('greetBtn');
  if (button) button.onclick = greetUser;

  button = document.getElementById('recBtn');
  if (button) button.onclick = recommendDrink;

  button = document.getElementById('rateBtn');
  if (button) button.onclick = rateDessert;

  button = document.getElementById('hoursBtn');
  if (button) button.onclick = showHours;
};