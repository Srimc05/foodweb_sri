import { db } from "./firebase-config.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

const form = document.getElementById("form");
const message = document.getElementById("message");
const submitButton = document.getElementById("textbtn");

form.addEventListener("submit", submitForm);

function clearErrors() {
    document.querySelectorAll(".error").forEach(function(item) {
        item.textContent = "";
    });
}

function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}

function validateForm() {

    clearErrors();

    let isValid = true;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phonenumber = document.getElementById("phonenumber").value.trim();
    const position = document.getElementById("position").value;
    const whyshould = document.getElementById("whyshould").value.trim();

    console.log(name);
    console.log(email);
    console.log(phonenumber);
    console.log(position);
    console.log(whyshould);

    if (name === "") {
        console.log("Name failed");
        document.getElementById("nameError").textContent = "Name is required";
        isValid = false;
    }

    if ( (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
        console.log("Email failed");
        document.getElementById("emailError").textContent = "Enter valid email";
        isValid = false;
    }

   if (!/^\d{10}$/.test(phonenumber)){
        console.log("Phone failed");
        document.getElementById("phonenumberError").textContent = "Enter valid phone number";
        isValid = false;
    }

    if (position === "") {
        console.log("Position failed");
        document.getElementById("positionError").textContent = "Select a position";
        isValid = false;
    }

    if (whyshould.length < 20) {
        console.log("Textarea failed");
        document.getElementById("whyshouldError").textContent = "Minimum 20 characters required";
        isValid = false;
    }

    return isValid;
}
async function submitForm(event) {
    event.preventDefault();

    console.log("Form submitted");

    if (!validateForm()) {
        console.log("Validation failed");
        return;
    }

    console.log("Validation passed");

    submitButton.disabled = true;

    try {

        console.log("Sending to Firestore");

        await addDoc(collection(db, "applications"), {
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            phonenumber: document.getElementById("phonenumber").value.trim(),
            position: document.getElementById("position").value,
            experience: document.getElementById("experience").value,
            whyshould: document.getElementById("whyshould").value.trim(),
            submittedAt: serverTimestamp()
        });

        console.log("Stored successfully");

        form.reset();

        showMessage(
            "Application submitted successfully!",
            "success"
        );

    } catch (error) {

        console.log(error);

        showMessage(
            "Failed to submit application",
            "error"
        );
    }

    submitButton.disabled = false;
    submitButton.textContent = "Submit Application";
}