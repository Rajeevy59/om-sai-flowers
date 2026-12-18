const slash = String.fromCharCode(47);
const qMark = String.fromCharCode(63);
const proto = "https:";

const waParams = new URLSearchParams({
  phone: "919331807478",
  text: "Hello Om Sai Flowers! I want to inquire about fresh flowers."
});
const waHost = ["api", "whatsapp", "com"].join(".");
const waUrl = proto + slash + slash + waHost + slash + "send" + qMark + waParams.toString();

const mapParams = new URLSearchParams({
  api: "1",
  query: "OM SAI FLOWER 432 G.T ROAD NORTH HOWRAH 711101"
});
const mapHost = ["www", "google", "com"].join(".");
const mapUrl = proto + slash + slash + mapHost + slash + "maps" + slash + "search" + slash + qMark + mapParams.toString();

["heroWaBtn", "barWaBtn"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.href = waUrl;
});

["heroMapBtn", "barMapBtn", "addrMapBtn"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.href = mapUrl;
});



const galleryModal = document.getElementById("galleryModal");
const allPhotosGrid = document.getElementById("allPhotosGrid");
const openGalleryBtn = document.getElementById("openGalleryBtn");
const openGalleryTop = document.getElementById("openGalleryTop");
const closeGalleryBtn = document.getElementById("closeGalleryBtn");
const shareBtn = document.getElementById("shareBtn");

const toggleReviewFormBtn = document.getElementById("toggleReviewFormBtn");
const reviewForm = document.getElementById("reviewForm");
const reviewList = document.getElementById("reviewList");
const reviewSummary = document.getElementById("reviewSummary");

// Load all 25 photos (photo1.jpeg to photo25.jpeg)
function openAllPhotos() {
  let html = "";
  for (let i = 25; i >= 1; i--) {
    html += `<img src="images/photo${i}.jpeg" alt="Om Sai Flowers Stock ${i}" loading="lazy" />`;
  }
  allPhotosGrid.innerHTML = html;
  galleryModal.classList.add("open");
}

openGalleryBtn.addEventListener("click", openAllPhotos);
openGalleryTop.addEventListener("click", openAllPhotos);

document.querySelectorAll(".strip-img").forEach((img) => {
  img.addEventListener("click", openAllPhotos);
});

closeGalleryBtn.addEventListener("click", () => {
  galleryModal.classList.remove("open");
});

// Share Button
shareBtn.addEventListener("click", async () => {
  const shareData = {
    title: "OM SAI FLOWERS - Wholesale & Retail Flower Supplier",
    text: "OM SAI FLOWERS (432, G. T. Road (N), Howrah - 711 101) — Roses, Carnation, Lilies, Chrysanthemum, Gerberas & Gypsophila",
    url: window.location.href
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (err) {
      // User canceled share
    }
  } else if (navigator.clipboard) {
    await navigator.clipboard.writeText(window.location.href);
    alert("Link copied! You can paste and share it on WhatsApp.");
  }
});

// Interactive Customer Reviews
let reviews = JSON.parse(localStorage.getItem("omSaiReviews") || "[]");

function renderReviews() {
  if (reviews.length === 0) {
    reviewSummary.textContent = "No reviews yet. Be the first to review Om Sai Flowers!";
    reviewList.innerHTML = "";
    return;
  }

  const avg = (
    reviews.reduce((sum, r) => sum + Number(r.rating), 0) / reviews.length
  ).toFixed(1);

  reviewSummary.innerHTML = `<strong>${avg} ★</strong> (${reviews.length} ${
    reviews.length === 1 ? "review" : "reviews"
  })`;

  reviewList.innerHTML = reviews
    .map((r) => {
      const stars = "★".repeat(r.rating) + "☆".repeat(5 - r.rating);
      return `
        <div class="review-item">
          <div class="rev-top">
            <strong>${r.name}</strong>
            <span class="rev-stars">${stars}</span>
          </div>
          <p>${r.text}</p>
        </div>
      `;
    })
    .join("");
}

toggleReviewFormBtn.addEventListener("click", () => {
  reviewForm.classList.toggle("open");
});

reviewForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("reviewerName").value.trim();
  const rating = Number(document.getElementById("reviewerRating").value);
  const text = document.getElementById("reviewerText").value.trim();

  if (!name || !text) return;

  reviews.unshift({ name, rating, text });
  localStorage.setItem("omSaiReviews", JSON.stringify(reviews));

  reviewForm.reset();
  reviewForm.classList.remove("open");
  renderReviews();
});

renderReviews();


