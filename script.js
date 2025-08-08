  function changeBackgroundColor() {
      const newColor = getRandomColor();
      console.log(`New color: ${newColor}`);
      document.body.style.background = newColor;
    }

    function getRandomColor() {
      const letters = '0123456789ABCDEF';
      let color = '#';

      for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
      }
      return color;
    }


    function validate() {
                const name = document.getElementById("name").value.trim();
                const email = document.getElementById("email").value.trim();
                const phone = document.getElementById("phone").value.trim();
                const city = document.getElementById("city").value.trim();

                const nameError = document.getElementById("nameerror");
                const emailError = document.getElementById("emailerror");
                const phonenumberError = document.getElementById("phonenumbererror");
                const cityError = document.getElementById("cityerror");


                nameError.textContent = "";
                emailError.textContent = "";
                phonenumberError.textContent = "";
                cityError.textContent = "";

                let isValid = true;
                if (name === "") {
                    nameError.textContent = "Please enter your name.";
                    isValid = false;
                } else if (name.length <= 3) {
                    nameError.textContent = "Name must be atleast 3 characters.";
                    isValid = false;
                }
                if (email === "") {
                    emailError.textContent = "Please enter your email.";
                    isValid = false;
                }
                if (phone === "") {
                    phonenumberError.textContent = "Please enter your phone number.";
                    isValid = false;
                }
                if (city === "") {
                    cityError.textContent = "Please enter your city.";
                    isValid = false;
                }

                if (isValid) {
                    alert("Form submitted successfully!");
                }
                return isValid;
            }