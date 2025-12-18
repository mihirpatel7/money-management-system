document.addEventListener('DOMContentLoaded', () => {
    const accountForm = document.getElementById('account-form');
    const transactionForm = document.getElementById('transaction-form');

    // Event Listeners
    accountForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('account-name').value;
        const balance = document.getElementById('account-balance').value;

        fetch('/accounts', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, balance }),
          })
          .then(response => response.json())
          .then(data => console.log(data));

        accountForm.reset();
    });

    transactionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const accountId = document.getElementById('transaction-account-id').value;
        const amount = document.getElementById('transaction-amount').value;
        const description = document.getElementById('transaction-description').value;

        fetch('/transactions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ account_id: accountId, amount, description }),
          })
          .then(response => response.json())
          .then(data => console.log(data));

        transactionForm.reset();
    });
});