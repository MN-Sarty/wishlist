const wishlistData = {
  electronics: [
    "Headphones",
    "Long Tripod stand",
    "C Type vlogging microphone",
    "Hair straightener",
    "Samsung S10 tablet with stylus ~N$12 000",
    "Second hand digital camera",
    "Power bank"
  ],
  miscellenous: [
    "EFT of N$400",
    "A gift card",
    "An umbrella with blue in the design",
    "Feather pillow",
    {label: "Star hair clips", url:"https://pin.it/3xikGwnk7"},
    "Claw clip",
  ],
  exercise: [
    "White or baby blue yoga mat",
    "Resistance band"
  ],
  jewellery: [
    {label: "Nose hoop N$100", url:"https://vt.tiktok.com/ZSsY4y8C6/"},
  ],
  scents: [
    "Ariana Grande Thank U Next body mist N$400",
    "Baby powder, preferably unscented",
    {label:"Scented white or baby blue candle with a unique design", url:"https://www.tiktok.com/@ombili.glow?_r=1&_t=ZS-9Bg5NhZwXY1"}
  ],
  sewing: [
    "Bobbin case from PNA N$40",
    {label:"Pinking Shears", url:"https://pin.it/2FZBKAsbN"},
    "Lint roller refill",
  ],
  makeup: [
    {label:"Raspberry Jelly lip gloss N$80", url:"https://www.instagram.com/p/DcGxjDVNCRD/?dmpr=MTAwcnJvOHB1eXVoNg=="},
    {label: "Summer Fridays lip gloss, Brown sugar and cherry N$200", url:"https://www.instagram.com/p/DbhKNhKiMr_/?fqnt=MW83c3d2cHZ6eHhuYw=="},
    "Setting spray",
    "Light blue and white eye shadow palette",
  ],
  food: [
    "A box of chocolate ice lollies",
    "A tub of CHOCOLATE ice cream",
  ],
  clothes: [
    "Fitted white t-shirt xs/ss",
    "White tank top xs/ss",
    "Fitted black t-shirt xs/ss",
  ],
  clay: [
    "Air dry WHITE clay",
    "Rolling pin",
    "Sponge",
    "Crafting knife",
    "Sculpting tools",
    "Sanding paper",
    "Paint palette",
    "White acrylic paint",
    "Baby blue acrylic paint",
    "Black acrylic paint",
    "Medium sized paint brush",
    "Skinny liner paint brush",
    "Flat brush",
    "Mod podge",
  ],
};

const modal = document.getElementById("envelopeModal");
const closeBtn = document.getElementById("closeModal");
const letterTitle = document.getElementById("letterTitle");
const wishlistItems = document.getElementById("wishlistItems");
const shelves = document.querySelectorAll(".shelf");

shelves.forEach((shelf) => {
  shelf.addEventListener("click", () => {
    const category = shelf.dataset.category;
    const titleText = shelf.querySelector(".shelf-title").textContent;
    const items = wishlistData[category] || ["No items added yet."];

    letterTitle.textContent = titleText;
    wishlistItems.innerHTML = items
      .map((item) => {
        if (typeof item === "string") {
          return `<li>✦ ${item}</li>`;
        }
        return `<li>✦ <a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.label}</a></li>`;
      })
      .join("");

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
  });
});

function closeLetter() {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
}

closeBtn.addEventListener("click", closeLetter);

// Close when clicking outside the envelope/letter on the blurred background
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeLetter();
  }
});
