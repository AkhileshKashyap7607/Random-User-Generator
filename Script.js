async function getEmployees() {
    try {
        const response = await fetch("https://dummy.restapiexample.com/api/v1/employees");
        const data = await response.json();

        console.log("Full Response:", data);
        console.log("Employees:", data.data);
    } catch (error) {
        console.error("Error:", error);
    }
}

getEmployees();