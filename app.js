// Question1: Mark Sheet
        function generateMarkSheet() {
            const name = document.getElementById("studentName").value;
            const roll = document.getElementById("rollNo").value;
            const math = Number(document.getElementById("math").value);
            const science = Number(document.getElementById("science").value);
            const english = Number(document.getElementById("english").value);
            const history = Number(document.getElementById("history").value);
            const computer = Number(document.getElementById("computer").value);
            const maxMarks = 100;

            if (math > maxMarks || science > maxMarks || english > maxMarks || history > maxMarks || computer > maxMarks) {
                document.getElementById("q1Output").innerHTML = "<p style='color:red'>Error: Marks cannot exceed 100!</p>";
                return;
            }

            if (math < 0 || science < 0 || english < 0 || history < 0 || computer < 0) {
                document.getElementById("q1Output").innerHTML = "<p style='color:red'>Error: Marks cannot be negative!</p>";
                return;
            }

            const totalMarks = math + science + english + history + computer;
            const subjects = 5;
            const percentage = (totalMarks / (maxMarks * subjects)) * 100;

            let grade, result;
            if (percentage >= 90) {
                grade = "A+";
                result = "Excellent";
            } else if (percentage >= 80) {
                grade = "A";
                result = "Very Good";
            } else if (percentage >= 70) {
                grade = "B";
                result = "Good";
            } else if (percentage >= 60) {
                grade = "C";
                result = "Fair";
            } else if (percentage >= 50) {
                grade = "D";
                result = "Pass";
            } else {
                grade = "F";
                result = "Fail";
            }

            document.getElementById("q1Output").innerHTML = `
                <p><strong>Student:</strong> ${name} | <strong>Roll:</strong> ${roll}</p>
                <p>Math: ${math}/100 | Science: ${science}/100 | English: ${english}/100 | History: ${history}/100 | Computer: ${computer}/100</p>
                <p><strong>Total:</strong> ${totalMarks}/${maxMarks * subjects} | <strong>Percentage:</strong> ${percentage.toFixed(2)}%</p>
                <p><strong>Grade:</strong> ${grade} | <strong>Result:</strong> ${result}</p>
            `;
        }

        // Question2: Reduce Manually
        function myReduce(arr, callback, initialValue) {
            let startIndex = 0;
            let accumulator;
            
            if (initialValue === undefined) {
                accumulator = arr[0];
                startIndex = 1;
            } else {
                accumulator = initialValue;
            }
            
            for (let i = startIndex; i < arr.length; i++) {
                accumulator = callback(accumulator, arr[i], i, arr);
            }
            
            return accumulator;
        }

        function performReduce() {
            const input = document.getElementById("reduceInput").value;
            const numbers = input.split(",").map(Number);
            
            const sum = myReduce(numbers, function(acc, val) {
                return acc + val;
            }, 0);
            
            const product = myReduce(numbers, function(acc, val) {
                return acc * val;
            }, 1);
            
            document.getElementById("q2Output").innerHTML = `
                <p><strong>Array:</strong> [${numbers.join(", ")}]</p>
                <p><strong>Sum:</strong> ${sum}</p>
                <p><strong>Product:</strong> ${product}</p>
            `;
        }

        // Question3: Reverse Array In-Place
        function reverseArray(arr) {
            let left = 0;
            let right = arr.length - 1;
            
            while (left < right) {
                let temp = arr[left];
                arr[left] = arr[right];
                arr[right] = temp;
                left++;
                right--;
            }
            
            return arr;
        }

        function performReverse() {
            const input = document.getElementById("reverseInput").value;
            const arr = input.split(",").map(Number);
            const original = arr.slice();
            
            reverseArray(arr);
            
            document.getElementById("q3Output").innerHTML = `
                <p><strong>Original:</strong> [${original.join(", ")}]</p>
                <p><strong>Reversed (in-place):</strong> [${arr.join(", ")}]</p>
            `;
        }

        // Question4: Merge Arrays
        function mergeArrays(arr1, arr2) {
            let merged = [];
            
            for (let i = 0; i < arr1.length; i++) {
                merged[merged.length] = arr1[i];
            }
            
            for (let i = 0; i < arr2.length; i++) {
                merged[merged.length] = arr2[i];
            }
            
            return merged;
        }

        function performMerge() {
            const input1 = document.getElementById("mergeInput1").value;
            const input2 = document.getElementById("mergeInput2").value;
            const arr1 = input1.split(",").map(Number);
            const arr2 = input2.split(",").map(Number);
            
            const merged = mergeArrays(arr1, arr2);
            
            document.getElementById("q4Output").innerHTML = `
                <p><strong>Array 1:</strong> [${arr1.join(", ")}]</p>
                <p><strong>Array 2:</strong> [${arr2.join(", ")}]</p>
                <p><strong>Merged:</strong> [${merged.join(", ")}]</p>
            `;
        }

        // Question5: Reverse Words
        function performReverseWords() {
            const sentence = document.getElementById("sentenceInput").value;
            let words = sentence.split(" ");
            let reversed = "";
            
            for (let i = words.length - 1; i >= 0; i--) {
                reversed += words[i];
                if (i > 0) {
                    reversed += " ";
                }
            }
            
            document.getElementById("q5Output").innerHTML = `
                <p><strong>Original:</strong> ${sentence}</p>
                <p><strong>Reversed:</strong> ${reversed}</p>
            `;
        }

        // Question6: Hoisting Examples
        function showHoisting() {
            let output = "";
            
            output += "<p><strong>var hoisting:</strong> undefined (hoisted but not initialized)</p>";
            
            try {
                let test = letVariable;
            } catch(e) {
                output += "<p><strong>let hoisting:</strong> ReferenceError: Cannot access before initialization</p>";
            }
            
            try {
                const test = constVariable;
            } catch(e) {
                output += "<p><strong>const hoisting:</strong> ReferenceError: Cannot access before initialization</p>";
            }
            
            output += "<p><strong>function declaration:</strong> Fully hoisted, can be called before declaration</p>";
            output += "<p><strong>function expression with var:</strong> Variable hoisted as undefined, TypeError when called</p>";
            
            var varVariable = "I am var";
            let letVariable = "I am let";
            const constVariable = "I am const";
            
            document.getElementById("q6Output").innerHTML = output;
        }

        // Question7: Login with Hoisting Bug
        function performLogin() {
            const username = document.getElementById("loginUsername").value;
            const password = document.getElementById("loginPassword").value;
            const correctUsername = "admin";
            const correctPassword = "12345";
            
            function validateLogin() {
                if (!username) {
                    let isLoggedIn = false;
                    return isLoggedIn;
                }
                if (username === correctUsername && password === correctPassword) {
                    let isLoggedIn = true;
                    return isLoggedIn;
                }
                return isLoggedIn; // Bug: isLoggedIn not accessible here
            }
            
            let loginSuccess = validateLogin();
            
            if (typeof loginSuccess === "undefined") {
                document.getElementById("q7Output").innerHTML = `
                    <p style='color:red'><strong>Hoisting Bug!</strong> isLoggedIn variable not accessible in outer scope</p>
                    <p>Variables declared with let inside blocks are block-scoped</p>
                `;
            } else if (loginSuccess) {
                document.getElementById("q7Output").innerHTML = `
                    <p style='color:green'><strong>Login Successful!</strong> Welcome ${username}</p>
                `;
            } else {
                document.getElementById("q7Output").innerHTML = `
                    <p style='color:red'><strong>Login Failed!</strong> Invalid credentials</p>
                `;
            }
        }

        // Question8: Email Templates
        function generateEmailTemplate() {
            const type = document.getElementById("emailType").value;
            const name = document.getElementById("emailName").value;
            const extra = document.getElementById("emailExtra").value;
            const amount = document.getElementById("emailAmount").value;
            
            let emailContent = "";
            
            if (type === "welcome") {
                emailContent = `Hello ${name},

Welcome to ${extra}!
Your account has been created with email: ${amount}

Get started by logging into your dashboard.

Best regards,
The Team`;
                
            } else if (type === "order") {
                emailContent = `Hi ${name},

Your order #${extra} has been confirmed.

Total Amount: $${amount}
Estimated Delivery: 3-5 business days

Thank you for your purchase!

Best regards,
Sales Team`;
                
            } else if (type === "reset") {
                const resetLink = "https://example.com/reset/" + Math.random().toString(36).substring(2, 10);
                emailContent = `Dear ${name},

A password reset was requested for your account.

Reset Link: ${resetLink}
This link expires in ${extra} hours.

If you didn't request this, please ignore this email.

Best regards,
Security Team`;
            }
            
            document.getElementById("q8Output").innerHTML = `
                <p><strong>Generated Email:</strong></p>
                <pre>${emailContent}</pre>
            `;
        }

        // Question9: Template Performance Demo
        function testPerformance() {
            const input = document.getElementById("perfInput").value;
            const items = input.split(",");
            
            const startSlow = performance.now();
            let slowResult = [];
            for (let i = 0; i < items.length; i++) {
                let processed = `Item ${i}: ${items[i].toUpperCase()} - Length: ${items[i].length}`;
                slowResult.push(processed);
            }
            const endSlow = performance.now();
            
            const startFast = performance.now();
            let fastResult = [];
            let item, upper;
            for (let i = 0; i < items.length; i++) {
                item = items[i];
                upper = item.toUpperCase();
                fastResult.push("Item " + i + ": " + upper + " - Length: " + item.length);
            }
            const endFast = performance.now();
            
            document.getElementById("q9Output").innerHTML = `
                <p><strong>Template Literal Time:</strong> ${(endSlow - startSlow).toFixed(4)}ms</p>
                <p><strong>Concatenation Time:</strong> ${(endFast - startFast).toFixed(4)}ms</p>
                <p><strong>Results Match:</strong> ${slowResult.join(" === ")}</p>
                <p><em>Template literals in loops create new function calls each iteration, causing overhead</em></p>
            `;
        }