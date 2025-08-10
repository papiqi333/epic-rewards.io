
const games = [
  {id: 1, name: 'Dream League', amounts: [1000, 2000, 5000, 10000]},
  {id: 2, name: 'Fortnite', amounts: [500, 1500, 3000, 7000]},
  {id: 3, name: 'Clash Royale', amounts: [100, 500, 1500, 3000]},
  {id: 4, name: 'PUBG Mobile', amounts: [250, 1000, 2000, 5000]},
  {id: 5, name: 'Apex Legends', amounts: [200, 800, 1800, 4000]},
  {id: 6, name: 'Roblox', amounts: [300, 1200, 2500, 6000]},
  {id: 7, name: 'Among Us', amounts: [50, 150, 400, 1000]},
  {id: 8, name: 'Minecraft', amounts: [100, 400, 900, 2000]},
  {id: 9, name: 'Call of Duty', amounts: [200, 600, 1200, 2500]},
  {id: 10, name: 'FIFA', amounts: [300, 900, 1800, 3500]},
  {id: 11, name: 'Rocket League', amounts: [150, 400, 900, 1800]},
  {id: 12, name: 'Genshin Impact', amounts: [200, 700, 1500, 3200]},
  {id: 13, name: 'Brawl Stars', amounts: [100, 300, 800, 1500]},
  {id: 14, name: 'Candy Crush', amounts: [50, 150, 400, 900]},
  {id: 15, name: 'League of Legends', amounts: [200, 700, 1600, 3500]},
  {id: 16, name: 'DOTA 2', amounts: [250, 800, 1800, 4000]},
  {id: 17, name: 'Mobile Legends', amounts: [200, 600, 1500, 3500]},
  {id: 18, name: 'Hearthstone', amounts: [100, 400, 900, 1800]},
  {id: 19, name: 'Pokemon GO', amounts: [150, 500, 1200, 2500]},
  {id: 20, name: 'Valorant', amounts: [300, 900, 2000, 4000]}
];

const gamesGrid = document.getElementById('gamesGrid');
const rewardForm = document.getElementById('rewardForm');
const flowModal = document.getElementById('flowModal');
const closeModalBtn = document.getElementById('closeModal');
const amountsGrid = document.getElementById('amountsGrid');
const nextBtn = document.getElementById('nextBtn');
const loadingScreen = document.getElementById('loadingScreen');
const progressBar = document.getElementById('progressBar');
const step1 = document.getElementById('step1');
const step2 = document.getElementById('step2');
const step3 = document.getElementById('step3');
const completeScreen = document.getElementById('completeScreen');
const offersBtn = document.getElementById('offersBtn');
const finalOfferBtn = document.getElementById('finalOfferBtn');
const popups = document.getElementById('popups');
const visitorCount = document.getElementById('visitorCount');

let selectedGame = null;
let selectedAmount = null;

// Generate amounts buttons based on selected game
function generateAmounts(amounts) {
  amountsGrid.innerHTML = '';
  amounts.forEach(amount => {
    const btn = document.createElement('button');
    btn.textContent = amount;
    btn.addEventListener('click', () => {
      selectedAmount = amount;
      document.querySelectorAll('#amountsGrid button').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
    amountsGrid.appendChild(btn);
  });
}

// Show modal and initialize form for selected game
function showModal(game) {
  selectedGame = game;
  flowModal.classList.remove('hidden');
  flowModal.setAttribute('aria-hidden', 'false');
  document.getElementById('modalTitle').textContent = `Get Free Reward — ${game.name}`;
  rewardForm.reset();
  selectedAmount = null;
  generateAmounts(game.amounts);
  loadingScreen.classList.add('hidden');
  completeScreen.classList.add('hidden');
  rewardForm.classList.remove('hidden');
}

// Hide modal
function hideModal() {
  flowModal.classList.add('hidden');
  flowModal.setAttribute('aria-hidden', 'true');
}

// Show loading progress and steps
function startLoading() {
  rewardForm.classList.add('hidden');
  loadingScreen.classList.remove('hidden');
  completeScreen.classList.add('hidden');

  let progress = 0;
  let step = 1;
  progressBar.style.width = '0%';
  step1.classList.remove('active');
  step2.classList.remove('active');
  step3.classList.remove('active');

  const interval = setInterval(() => {
    progress += 2;
    progressBar.style.width = progress + '%';

    if (progress >= 33 && step === 1) {
      step1.classList.add('active');
      step = 2;
    } else if (progress >= 66 && step === 2) {
      step2.classList.add('active');
      step = 3;
    } else if (progress >= 100 && step === 3) {
      step3.classList.add('active');
      clearInterval(interval);
      loadingScreen.classList.add('hidden');
      completeScreen.classList.remove('hidden');
      // Update offers buttons href (example link)
      offersBtn.href = "https://example.com/offers";
      finalOfferBtn.href = "https://example.com/offers";
    }
  }, 100);
}

// Popup messages cycling
const popupMessages = [
  'Ben won 4552 coins',
  'Anna got 1200 V-Bucks',
  'Mark completed a task',
  'Sara unlocked 3000 coins',
  'John just claimed a reward'
];

function showPopups() {
  const pop = document.createElement('div');
  pop.className = 'pop';
  pop.textContent = popupMessages[Math.floor(Math.random() * popupMessages.length)];
  popups.appendChild(pop);
  setTimeout(() => {
    pop.remove();
  }, 5000);
}

// Update visitor count randomly between 1000 and 9000
function updateVisitorCount() {
  visitorCount.textContent = Math.floor(Math.random() * 8000) + 1000;
}

// Event listeners
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    const name = card.querySelector('h4').textContent;
    const game = games.find(g => g.name === name);
    showModal(game);
  });
});

closeModalBtn.addEventListener('click', hideModal);

nextBtn.addEventListener('click', () => {
  const username = document.getElementById('username').value.trim();
  if (!username) {
    alert('Please enter your username or ID');
    return;
  }
  if (!selectedAmount) {
    alert('Please select an amount');
    return;
  }
  startLoading();
});

setInterval(showPopups, 7000);
setInterval(updateVisitorCount, 5000);

updateVisitorCount();
