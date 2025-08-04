// Movie Night Budget Calculator JavaScript
// Replicates the functionality from MovieNight.java

function calculateBudget() {
    // Get input values
    const budget = parseFloat(document.getElementById('budget').value);
    const movieTicket = parseFloat(document.getElementById('movieTicket').value);
    const snackPrice = parseFloat(document.getElementById('snackPrice').value);

    // Validate inputs
    if (!budget || !movieTicket || !snackPrice) {
        showError('Please fill in all fields with valid numbers.');
        return;
    }

    if (budget <= 0 || movieTicket <= 0 || snackPrice <= 0) {
        showError('Please enter positive values for all fields.');
        return;
    }

    // Calculate values (same logic as Java)
    const totalCostPerPerson = movieTicket + snackPrice;
    const friendsCount = Math.floor(budget / totalCostPerPerson);
    const moneyLeftover = budget % totalCostPerPerson;
    const withinBudget = totalCostPerPerson <= budget;

    // Update results
    document.getElementById('friendsCount').textContent = friendsCount;
    document.getElementById('costPerPerson').textContent = `$${totalCostPerPerson.toFixed(2)}`;
    document.getElementById('moneyLeftover').textContent = `$${moneyLeftover.toFixed(2)}`;
    document.getElementById('withinBudget').textContent = withinBudget ? 'Yes!' : 'No';

    // Show results with animation
    showResults();
    
    // Update status message
    updateStatusMessage(budget, totalCostPerPerson, friendsCount, withinBudget);
}

function showResults() {
    const resultsSection = document.getElementById('results');
    resultsSection.style.display = 'block';
    
    // Add animation class
    resultsSection.classList.add('show');
    
    // Scroll to results
    resultsSection.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
    });
}

function updateStatusMessage(budget, totalCostPerPerson, friendsCount, withinBudget) {
    const statusMessage = document.getElementById('statusMessage');
    const budgetStatus = document.getElementById('budgetStatus');
    
    // Remove existing status classes
    budgetStatus.className = 'budget-status';
    statusMessage.className = 'status-message';
    
    let message = '';
    let statusClass = '';
    
    if (friendsCount === 0) {
        message = `Oops! Your budget of $${budget.toFixed(2)} isn't enough for even one person. Each person costs $${totalCostPerPerson.toFixed(2)}. You might need to save more or find cheaper options! 🎬`;
        statusClass = 'status-danger';
    } else if (friendsCount === 1) {
        message = `Great! You can invite ${friendsCount} friend for your movie night! You'll have $${(budget - totalCostPerPerson).toFixed(2)} leftover. 🍿`;
        statusClass = 'status-success';
    } else if (friendsCount <= 3) {
        message = `Awesome! You can invite ${friendsCount} friends to your movie night! That's a cozy group. You'll have $${(budget - (totalCostPerPerson * friendsCount)).toFixed(2)} leftover. 🎉`;
        statusClass = 'status-success';
    } else if (friendsCount <= 6) {
        message = `Fantastic! You can invite ${friendsCount} friends! That's a perfect movie night crowd. You'll have $${(budget - (totalCostPerPerson * friendsCount)).toFixed(2)} leftover. 🎬✨`;
        statusClass = 'status-success';
    } else {
        message = `Incredible! You can invite ${friendsCount} friends! That's a huge movie night party! You'll have $${(budget - (totalCostPerPerson * friendsCount)).toFixed(2)} leftover. 🎊🎬`;
        statusClass = 'status-success';
    }
    
    statusMessage.textContent = message;
    statusMessage.classList.add(statusClass);
}

function showError(message) {
    const statusMessage = document.getElementById('statusMessage');
    const budgetStatus = document.getElementById('budgetStatus');
    
    // Show results section if hidden
    const resultsSection = document.getElementById('results');
    resultsSection.style.display = 'block';
    
    // Update status
    budgetStatus.className = 'budget-status';
    statusMessage.className = 'status-message status-danger';
    statusMessage.textContent = message;
    
    // Scroll to error
    budgetStatus.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
    });
}

// Add event listeners for better UX
document.addEventListener('DOMContentLoaded', function() {
    // Add enter key support
    const inputs = document.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calculateBudget();
            }
        });
    });
    
    // Add input validation
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.value < 0) {
                this.value = 0;
            }
        });
    });
    
    // Add focus effects
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
});

// Add some fun animations
function addConfetti() {
    // Simple confetti effect for successful calculations
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';
        
        document.body.appendChild(confetti);
        
        const animation = confetti.animate([
            { transform: 'translateY(0px) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        animation.onfinish = () => {
            document.body.removeChild(confetti);
        };
    }
}

// Enhanced calculate function with confetti for good results
function calculateBudget() {
    // Get input values
    const budget = parseFloat(document.getElementById('budget').value);
    const movieTicket = parseFloat(document.getElementById('movieTicket').value);
    const snackPrice = parseFloat(document.getElementById('snackPrice').value);

    // Validate inputs
    if (!budget || !movieTicket || !snackPrice) {
        showError('Please fill in all fields with valid numbers.');
        return;
    }

    if (budget <= 0 || movieTicket <= 0 || snackPrice <= 0) {
        showError('Please enter positive values for all fields.');
        return;
    }

    // Calculate values (same logic as Java)
    const totalCostPerPerson = movieTicket + snackPrice;
    const friendsCount = Math.floor(budget / totalCostPerPerson);
    const moneyLeftover = budget % totalCostPerPerson;
    const withinBudget = totalCostPerPerson <= budget;

    // Update results
    document.getElementById('friendsCount').textContent = friendsCount;
    document.getElementById('costPerPerson').textContent = `$${totalCostPerPerson.toFixed(2)}`;
    document.getElementById('moneyLeftover').textContent = `$${moneyLeftover.toFixed(2)}`;
    document.getElementById('withinBudget').textContent = withinBudget ? 'Yes!' : 'No';

    // Show results with animation
    showResults();
    
    // Update status message
    updateStatusMessage(budget, totalCostPerPerson, friendsCount, withinBudget);
    
    // Add confetti for good results
    if (friendsCount > 0) {
        setTimeout(addConfetti, 500);
    }
} 