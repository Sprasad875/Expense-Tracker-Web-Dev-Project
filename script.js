// Fade-in animation on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.app-container').forEach(el => observer.observe(el));

// Expense Tracker Logic
let total = 0;

function addExpense() {
  const name = document.getElementById('expense-name').value.trim();
  const amount = parseFloat(document.getElementById('expense-amount').value);
  if (!name || isNaN(amount) || amount <= 0) {
    alert('Please enter valid expense details.');
    return;
  }

  const list = document.getElementById('expense-list');
  const li = document.createElement('li');
  li.innerHTML = `
    <span>${name}</span>
    <span>₹${amount.toFixed(2)}</span>
    <button onclick="removeExpense(this, ${amount})">✕</button>
  `;
  list.appendChild(li);

  total += amount;
  document.getElementById('total').innerText = total.toFixed(2);

  document.getElementById('expense-name').value = '';
  document.getElementById('expense-amount').value = '';
}

function removeExpense(button, amount) {
  button.parentElement.remove();
  total -= amount;
  document.getElementById('total').innerText = total.toFixed(2);
}

function splitExpense() {
  const numPeople = parseInt(document.getElementById('num-people').value);
  if (!numPeople || numPeople <= 0) {
    alert('Enter valid number of people.');
    return;
  }
  const perPerson = total / numPeople;
  document.getElementById('split-result').innerText =
    `Each person owes ₹${perPerson.toFixed(2)}`;
}
