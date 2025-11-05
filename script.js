
const form = document.getElementById("rsvp-form");
const responseMessage = document.getElementById("response-message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const attendanceValue = form.querySelector(
    'input[name="attendance"]:checked'
  );
  const nameValue = form.querySelector('input[name="name"]');
  const numberValue = form.querySelector('input[name="number"]');

  if (!attendanceValue || !nameValue || !numberValue) {
    responseMessage.textContent = "Լրացրեք բոլոր դաշտերը!";
    return;
  }

  const formData = {
    attendance: attendanceValue.value === "yes" ? "Կգանք" : "Չենք գալու",
    name: nameValue.value,
    number: numberValue.value,
  };

  console.log(formData);

});
