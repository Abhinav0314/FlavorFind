const API_KEY = '91f84f07f67141e58c9e71e38aeb7ee4'; // Replace with your actual API key
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsDiv = document.getElementById('results');

searchBtn.addEventListener('click', searchRecipes);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchRecipes();
});

async function searchRecipes() {
    const query = searchInput.value.trim();
    if (!query) return;

    resultsDiv.innerHTML = '<p style="text-align:center; grid-column: 1/-1;">Searching...</p>';

    try {
        // Using the complexSearch endpoint for better results
        const response = await fetch(`https://api.spoonacular.com/recipes/complexSearch?apiKey=${API_KEY}&query=${query}&number=9&addRecipeInformation=true`);

        if (!response.ok) {
            throw new Error('Failed to fetch recipes');
        }

        const data = await response.json();
        displayRecipes(data.results);
    } catch (error) {
        console.error('Error:', error);
        resultsDiv.innerHTML = `
            <div class="error">
                <p>Something went wrong. Please check your API key and try again.</p>
                <small>${error.message}</small>
            </div>
        `;
    }
}

function displayRecipes(recipes) {
    resultsDiv.innerHTML = '';

    if (!recipes || recipes.length === 0) {
        resultsDiv.innerHTML = '<p style="text-align:center; grid-column: 1/-1;">No recipes found. Try another term.</p>';
        return;
    }

    recipes.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recipe-card';

        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}">
            <div class="card-content">
                <h3>${recipe.title}</h3>
                <p>Ready in ${recipe.readyInMinutes} mins</p>
                <a href="${recipe.sourceUrl}" target="_blank" class="view-btn">View Recipe →</a>
            </div>
        `;

        resultsDiv.appendChild(card);
    });
}
