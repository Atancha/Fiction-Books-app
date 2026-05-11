const https = require('https');
const fs = require('fs');
const path = require('path');
const FormData = require('form-data');
const axios = require('axios');

const API_URL = 'https://mwikalii.alwaysdata.net/api/add_product';
const TMP_DIR = path.join(__dirname, 'tmp_covers');

if (!fs.existsSync(TMP_DIR)) fs.mkdirSync(TMP_DIR, { recursive: true });

const books = [
  {
    product_name: "The Great Gatsby",
    product_description: "Set in the Jazz Age, Nick Carraway narrates the mysterious life of his neighbor Jay Gatsby, a fabulously wealthy man obsessed with reuniting with his lost love Daisy Buchanan — a dazzling tale of ambition, love, and the American Dream.",
    product_cost: 350,
    coverTitle: "The Great Gatsby",
    coverAuthor: "Fitzgerald",
  },
  {
    product_name: "To Kill a Mockingbird",
    product_description: "Young Scout Finch watches her father, lawyer Atticus Finch, defend a Black man falsely accused of a crime in the American South — a profound and enduring story of justice, morality, and childhood innocence.",
    product_cost: 420,
    coverTitle: "To Kill a Mockingbird",
    coverAuthor: "Harper Lee",
  },
  {
    product_name: "1984",
    product_description: "In a totalitarian future society ruled by Big Brother, Winston Smith secretly rebels against the oppressive Party. George Orwell's chilling dystopian masterpiece remains one of the most important novels ever written.",
    product_cost: 380,
    coverTitle: "Nineteen Eighty-Four",
    coverAuthor: "George Orwell",
  },
  {
    product_name: "Harry Potter and the Philosopher's Stone",
    product_description: "On his 11th birthday, Harry Potter discovers he is a wizard and is invited to study at Hogwarts School of Witchcraft and Wizardry — the beginning of an epic magical adventure that has captivated millions worldwide.",
    product_cost: 500,
    coverTitle: "Harry Potter and the Philosopher's Stone",
    coverAuthor: "J.K. Rowling",
  },
  {
    product_name: "The Hunger Games",
    product_description: "In a dystopian future, sixteen-year-old Katniss Everdeen volunteers to take her sister's place in a televised death match. A gripping tale of survival, sacrifice, and rebellion against tyranny.",
    product_cost: 450,
    coverTitle: "The Hunger Games",
    coverAuthor: "Suzanne Collins",
  },
  {
    product_name: "Gone Girl",
    product_description: "On the morning of their fifth wedding anniversary, Amy Dunne disappears. Her husband Nick becomes the prime suspect. As the investigation unfolds, shocking secrets about their marriage are revealed in this psychological thriller.",
    product_cost: 480,
    coverTitle: "Gone Girl",
    coverAuthor: "Gillian Flynn",
  },
  {
    product_name: "The Da Vinci Code",
    product_description: "Harvard symbologist Robert Langdon is drawn into a murder mystery at the Louvre that leads to a trail of clues hidden in the works of Leonardo da Vinci — and a secret that could shake the foundations of Christianity.",
    product_cost: 520,
    coverTitle: "The Da Vinci Code",
    coverAuthor: "Dan Brown",
  },
  {
    product_name: "A Game of Thrones",
    product_description: "In the ruthless struggle for the Iron Throne of the Seven Kingdoms, noble families wage war and forge alliances while an ancient evil awakens beyond the Wall. The epic fantasy saga that inspired the HBO series.",
    product_cost: 650,
    coverTitle: "A Game of Thrones",
    coverAuthor: "George R R Martin",
  },
  {
    product_name: "The Hobbit",
    product_description: "Bilbo Baggins, a stay-at-home hobbit, is swept into an epic quest by the wizard Gandalf and a company of dwarves to reclaim the Lonely Mountain from the dragon Smaug — J.R.R. Tolkien's beloved fantasy classic.",
    product_cost: 400,
    coverTitle: "The Hobbit",
    coverAuthor: "Tolkien",
  },
  {
    product_name: "Dune",
    product_description: "On the desert planet Arrakis, young Paul Atreides must navigate deadly political intrigue, mystical prophecy, and the harsh wilderness to fulfill his destiny. Frank Herbert's sci-fi epic is unmatched in scope and vision.",
    product_cost: 580,
    coverTitle: "Dune",
    coverAuthor: "Frank Herbert",
  },
  {
    product_name: "Ender's Game",
    product_description: "Gifted child Andrew Ender Wiggin is recruited to a military academy in space to train for an upcoming alien invasion. Orson Scott Card's Hugo and Nebula award-winning novel is a landmark of science fiction.",
    product_cost: 470,
    coverTitle: "Ender's Game",
    coverAuthor: "Orson Scott Card",
  },
];

// Use Open Library search to find a cover_i (cover ID)
async function getCoverId(title, author) {
  const q = encodeURIComponent(`${title} ${author}`);
  const url = `https://openlibrary.org/search.json?q=${q}&limit=10&fields=cover_i,title,author_name`;
  const res = await axios.get(url, { timeout: 15000, headers: { 'User-Agent': 'FictionBooksApp/1.0' } });
  const docs = res.data.docs || [];
  for (const doc of docs) {
    if (doc.cover_i) return doc.cover_i;
  }
  return null;
}

function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    const proto = url.startsWith('https') ? https : require('http');
    const file = fs.createWriteStream(dest);
    proto.get(url, { headers: { 'User-Agent': 'FictionBooksApp/1.0' } }, res => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        file.close();
        fs.unlinkSync(dest);
        return downloadImage(res.headers.location, dest).then(resolve).catch(reject);
      }
      res.pipe(file);
      file.on('finish', () => file.close(() => resolve()));
    }).on('error', err => { file.close(); reject(err); });
  });
}

async function addBook(book) {
  console.log(`\nProcessing: ${book.product_name}`);

  // 1. Get cover ID
  let coverId;
  try {
    coverId = await getCoverId(book.coverTitle, book.coverAuthor);
  } catch (e) {
    console.log(`  ✗ Search failed: ${e.message}`);
    return;
  }

  if (!coverId) {
    console.log(`  ✗ No cover found in Open Library`);
    return;
  }

  // 2. Download cover — try L then M size
  const imgPath = path.join(TMP_DIR, `${coverId}.jpg`);
  const coverUrl = `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`;
  try {
    await downloadImage(coverUrl, imgPath);
  } catch (e) {
    console.log(`  ✗ Download failed: ${e.message}`);
    return;
  }

  const stat = fs.statSync(imgPath);
  if (stat.size < 3000) {
    console.log(`  ✗ Cover placeholder only (${stat.size} bytes), skipping`);
    fs.unlinkSync(imgPath);
    return;
  }
  console.log(`  ✓ Cover ready (${(stat.size / 1024).toFixed(1)} KB)`);

  // 3. Post to API
  const form = new FormData();
  form.append('product_name', book.product_name);
  form.append('product_description', book.product_description);
  form.append('product_cost', String(book.product_cost));
  form.append('product_photo', fs.createReadStream(imgPath), {
    filename: `cover_${coverId}.jpg`,
    contentType: 'image/jpeg',
  });

  try {
    const res = await axios.post(API_URL, form, {
      headers: form.getHeaders(),
      timeout: 30000,
    });
    console.log(`  ✓ Added → ${JSON.stringify(res.data)}`);
  } catch (err) {
    const detail = err.response?.data ? JSON.stringify(err.response.data) : err.message;
    console.error(`  ✗ API error: ${detail}`);
  }

  try { fs.unlinkSync(imgPath); } catch {}

  // Small delay between books to be polite to Open Library
  await new Promise(r => setTimeout(r, 800));
}

(async () => {
  console.log(`Adding ${books.length} books to FictionBooks...\n`);
  for (const book of books) {
    await addBook(book);
  }
  console.log('\nAll done! Cleaning up...');
  try { fs.rmSync(TMP_DIR, { recursive: true, force: true }); } catch {}
  console.log('Finished.');
})();
