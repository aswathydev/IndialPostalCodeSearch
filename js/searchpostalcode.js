document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("pincodeBtn")
        .addEventListener("click", searchByPincode);

    document.getElementById("locationBtn")
        .addEventListener("click", searchByLocation);

});


/* ================= SEARCH BY PINCODE ================= */
async function searchByPincode() {
    const pincode = document.getElementById("pincodeInput").value.trim();
    const resultDiv = document.getElementById("pincodeResult");

    if (pincode.length !== 6 || isNaN(pincode)) {
        resultDiv.innerHTML = `<p class="text-danger">Please enter a valid 6-digit pincode.</p>`;
        return;
    }

    resultDiv.innerHTML = `<p>Loading...</p>`;

    try {
        const response = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
        const data = await response.json();

        if (data[0].Status !== "Success") {
            resultDiv.innerHTML = `<p class="text-danger">No records found.</p>`;
            return;
        }

        let html = `<h5 class="mt-3">Post Offices</h5><ul class="list-group">`;

        data[0].PostOffice.forEach(po => {
            html += `
                <li class="list-group-item">
                    <strong>${po.Name}</strong><br>
                    ${po.District}, ${po.State}<br>
                    Branch: ${po.BranchType} | Delivery: ${po.DeliveryStatus}
                </li>
            `;
        });

        html += `</ul>`;
        resultDiv.innerHTML = html;

    } catch (error) {
        resultDiv.innerHTML = `<p class="text-danger">Something went wrong.</p>`;
        console.error(error);
    }
}

/* ================= SEARCH BY LOCATION ================= */
async function searchByLocation() {
    const location = document.getElementById("locationInput").value.trim();
    const resultDiv = document.getElementById("locationResult");

    if (!location) {
        resultDiv.innerHTML = `<p class="text-danger">Please enter a location.</p>`;
        return;
    }

    resultDiv.innerHTML = `<p>Loading...</p>`;

    try {
        const response = await fetch(`https://api.postalpincode.in/postoffice/${location}`);
        const data = await response.json();

        if (data[0].Status !== "Success") {
            resultDiv.innerHTML = `<p class="text-danger">No records found.</p>`;
            return;
        }

        let html = `<h5 class="mt-3">Post Offices</h5><ul class="list-group">`;

        data[0].PostOffice.forEach(po => {
            html += `
                <li class="list-group-item">
                    <strong>${po.Name}</strong><br>
                    ${po.District}, ${po.State}<br>
                    Pincode: ${po.Pincode}<br>
                    Branch: ${po.BranchType} | Delivery: ${po.DeliveryStatus}
                </li>
            `;
        });

        html += `</ul>`;
        resultDiv.innerHTML = html;

    } catch (error) {
        resultDiv.innerHTML = `<p class="text-danger">Something went wrong.</p>`;
        console.error(error);
    }
}
