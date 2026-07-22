// Page-specific behavior for submit.html.
function displayAccountDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const name = urlParams.get('name');
    const email = urlParams.get('email');
    const gender = urlParams.get('gender');
    const birth = urlParams.get('birth');
    const country = urlParams.get('country');
    const interests = urlParams.getAll('interest').join(', ');

    const detailsDiv = document.getElementById('accountDetails');
    detailsDiv.textContent = '';
    [
        ['Full Name', name],
        ['Email Address', email],
        ['Gender', gender],
        ['Date of Birth', birth],
        ['Country', country],
        ['Interests', interests]
    ].forEach(([label, value]) => {
        const row = document.createElement('p');
        const heading = document.createElement('strong');
        heading.textContent = `${label}: `;
        row.append(heading, document.createTextNode(value || 'Not provided'));
        detailsDiv.appendChild(row);
    });
}

function continueShopping() {
    window.location.href = "index.html";
}


window.onload = displayAccountDetails;
