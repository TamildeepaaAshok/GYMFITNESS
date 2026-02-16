function calculateBMI() {
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;

    if(weight === "" || height === "") {
        document.getElementById("result").innerText = "Please enter all fields!";
        return;
    }

    height = height / 100; // convert cm to meters
    let bmi = (weight / (height * height)).toFixed(2);

    let category = "";

    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi >= 18.5 && bmi < 24.9) {
        category = "Normal Weight";
    } else if (bmi >= 25 && bmi < 29.9) {
        category = "Overweight";
    } else {
        category = "Obese";
    }

    document.getElementById("result").innerText =
        "Your BMI is " + bmi + " (" + category + ")";
}


// Membership Form Alert
document.getElementById("membershipForm")
.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Membership Registration Successful!");
});
