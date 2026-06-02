document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  setupRentalCalculator();
});

function setupMobileMenu() {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (!hamburger || !navLinks) {
    return;
  }

  hamburger.addEventListener("click", () => {
    const isOpen = hamburger.classList.toggle("active");
    navLinks.classList.toggle("show");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });
}

function setupRentalCalculator() {
  const calculatePriceButton = document.getElementById("calculatePrice");
  const rentalForm = document.getElementById("rentalForm");

  if (calculatePriceButton) {
    calculatePriceButton.addEventListener("click", calculateRentalPrice);
  }

  if (rentalForm) {
    rentalForm.addEventListener("submit", submitRentalForm);
  }
}

function calculateRentalPrice() {
  const carType = document.getElementById("carType").value;
  const startDate = new Date(document.getElementById("startDate").value);
  const endDate = new Date(document.getElementById("endDate").value);
  const priceDisplay = document.getElementById("priceDisplay");

  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    alert("Please select valid dates.");
    return;
  }

  if (endDate <= startDate) {
    alert("End date must be after start date.");
    return;
  }

  const carPrices = {
    Lamborghini: 400,
    Ferrari: 350,
    "Alfa Romeo": 100,
    BMW: 150,
    Golf: 80,
    Mustang: 200,
    Peugeot: 70,
    Ibiza: 60,
    Audi: 120,
    Bugatti: 500
  };

  const millisecondsPerDay = 1000 * 60 * 60 * 24;
  const rentalDays = Math.ceil((endDate - startDate) / millisecondsPerDay);
  const basePrice = carPrices[carType];
  const startMonth = startDate.getMonth() + 1;
  const isHighSeason = startMonth >= 5 && startMonth <= 9;
  const finalPrice = isHighSeason ? rentalDays * basePrice * 1.5 : rentalDays * basePrice;

  priceDisplay.textContent = `Total Price: €${finalPrice.toFixed(2)}`;
}

function submitRentalForm(event) {
  event.preventDefault();

  const confirmationMessage = document.getElementById("confirmationMessage");

  if (!confirmationMessage) {
    return;
  }

  confirmationMessage.style.display = "block";
  confirmationMessage.textContent = "Booking Complete! Sign up now for amazing discounts!";
}
