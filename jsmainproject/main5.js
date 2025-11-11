function calculateEMI() {
    const amount = parseFloat(document.getElementById('amount').value);
    const annualInterest = parseFloat(document.getElementById('interest').value);
    const years = parseFloat(document.getElementById('years').value);
    const resultDiv = document.getElementById('result');

    if (!amount || !annualInterest || !years) {
        alert('Please enter all fields');
        return;
    }

    const monthlyInterest = annualInterest / 12 / 100;
    const months = years * 12;


    const emi = (amount * monthlyInterest * Math.pow(1 + monthlyInterest, months)) /
        (Math.pow(1 + monthlyInterest, months) - 1);

    const totalPayment = emi * months;
    const totalInterest = totalPayment - amount;

    resultDiv.innerHTML = `
        <p><strong>Monthly EMI:</strong> ₹${emi.toFixed(2)}</p>
        <p><strong>Total Payment:</strong> ₹${totalPayment.toFixed(2)}</p>
        <p><strong>Total Interest:</strong> ₹${totalInterest.toFixed(2)}</p>
      `;
}