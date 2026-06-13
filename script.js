function sum() {
            let no1 = Number(document.getElementById("no1").value);
            let no2 = Number(document.getElementById("no2").value);
            document.getElementById("ans").textContent = "Result: " + (no1 + no2);
        }

        function sub() {
            let no1 = Number(document.getElementById("no1").value);
            let no2 = Number(document.getElementById("no2").value);
            document.getElementById("ans").textContent = "Result: " + (no1 - no2);
        }

        function mul() {
            let no1 = Number(document.getElementById("no1").value);
            let no2 = Number(document.getElementById("no2").value);
            document.getElementById("ans").textContent = "Result: " + (no1 * no2);
        }

        function div() {
            let no1 = Number(document.getElementById("no1").value);
            let no2 = Number(document.getElementById("no2").value);

            if (no2 === 0) {
                document.getElementById("ans").textContent = "Cannot divide by zero!";
            } else {
                document.getElementById("ans").textContent = "Result: " + (no1 / no2);
            }
        }