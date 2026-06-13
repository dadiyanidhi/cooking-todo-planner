const RECIPES = [
  { id: 1, name: "Aloo Paratha", type: "Breakfast", diets: ["Veg", "Vegan", "Swaminarayan"], cost: 1, ingredients: ["Atta", "Potatoes", "Spices", "Oil"], instructions: "Stuff spicy potato mash in wheat dough and griddle until golden.", yt: "https://www.youtube.com/results?search_query=kabitaskitchen+aloo+paratha", g: "https://www.google.com/search?q=best+aloo+paratha+recipe", img: "file:///Users/nidhidadiya/.gemini/antigravity/brain/a2291ee6-6bcd-49d7-8c6a-d33ea365ac6b/aloo_paratha_image_1781329989158.png" },
  { id: 9, name: "Raw Banana Paratha", type: "Breakfast", diets: ["Jain", "Veg", "Vegan"], cost: 1, ingredients: ["Atta", "Raw Banana", "Spices", "Oil"], instructions: "Use boiled raw banana mash instead of potato for a perfect Jain breakfast.", yt: "https://www.youtube.com/results?search_query=jain+aloo+paratha+raw+banana", g: "https://www.google.com/search?q=jain+raw+banana+paratha", img: "file:///Users/nidhidadiya/.gemini/antigravity/brain/a2291ee6-6bcd-49d7-8c6a-d33ea365ac6b/aloo_paratha_image_1781329989158.png" },
  { id: 14, name: "Jain Khichu", type: "Breakfast", diets: ["Jain", "Veg", "Vegan", "Swaminarayan"], cost: 1, ingredients: ["Rice Flour", "Cumin Seeds", "Green Chilies", "Oil"], instructions: "Steamed rice flour dough served with groundnut oil and pickle spice.", yt: "https://www.youtube.com/results?search_query=hebbars+kitchen+khichu", g: "https://www.google.com/search?q=jain+khichu+recipe" },
  { id: 10, name: "Jain Poha", type: "Breakfast", diets: ["Jain", "Swaminarayan"], cost: 1, ingredients: ["Flattened Rice", "Cabbage", "Peanuts", "Curry Leaves"], instructions: "Crunchy poha using cabbage instead of onions for crunch.", yt: "https://www.youtube.com/results?search_query=jain+poha+recipe", g: "https://www.google.com/search?q=jain+no+onion+no+garlic+poha" },
  { id: 5, name: "Onion Poha", type: "Breakfast", diets: ["Veg", "Vegan", "Gluten Free"], cost: 1, ingredients: ["Flattened Rice", "Onions", "Peanuts", "Curry Leaves"], instructions: "Light and fluffy flattened rice with sautéed onions and peanuts.", yt: "https://www.youtube.com/results?search_query=ranveer+brar+poha", g: "https://www.google.com/search?q=kanda+poha+recipe" },
  { id: 8, name: "Masala Dosa", type: "Breakfast", diets: ["Veg", "Vegan", "Gluten Free", "Swaminarayan"], cost: 2, ingredients: ["Rice Flour", "Urad Dal", "Potatoes", "Onions", "Coconut chutney"], instructions: "Crispy fermented crepe with savory potato filling.", yt: "https://www.youtube.com/results?search_query=hebbars+kitchen+masala+dosa", g: "https://www.google.com/search?q=crispy+masala+dosa+recipe" },
  
  { id: 3, name: "Dal Khichdi", type: "Lunch", diets: ["Veg", "Gluten Free", "Swaminarayan", "Vegan"], cost: 1, ingredients: ["Rice", "Moong Dal", "Turmeric", "Cumin", "Ghee", "Ginger"], instructions: "Comforting one-pot meal of rice and lentils tempered with ghee.", yt: "https://www.youtube.com/results?search_query=ranveer+brar+dal+khichdi", g: "https://www.google.com/search?q=perfect+dal+khichdi+recipe", img: "file:///Users/nidhidadiya/.gemini/antigravity/brain/a2291ee6-6bcd-49d7-8c6a-d33ea365ac6b/dal_khichdi_image_1781330067525.png" },
  { id: 11, name: "Jain Dal Khichdi", type: "Lunch", diets: ["Jain"], cost: 1, ingredients: ["Rice", "Moong Dal", "Turmeric", "Cumin", "Ghee"], instructions: "Strictly Satvik khichdi without onion, garlic, or ginger.", yt: "https://www.youtube.com/results?search_query=jain+dal+khichdi", g: "https://www.google.com/search?q=jain+dal+khichdi+recipe", img: "file:///Users/nidhidadiya/.gemini/antigravity/brain/a2291ee6-6bcd-49d7-8c6a-d33ea365ac6b/dal_khichdi_image_1781330067525.png" },
  { id: 12, name: "Jain Chana Masala", type: "Lunch", diets: ["Jain"], cost: 2, ingredients: ["Chickpeas", "Tomatoes", "Cumin", "Green Chilies", "Spices"], instructions: "Spicy chickpeas in a rich tomato base without any root vegetables.", yt: "https://www.youtube.com/results?search_query=jain+chana+masala", g: "https://www.google.com/search?q=jain+chole+masala+recipe" },
  { id: 7, name: "Chana Masala", type: "Lunch", diets: ["Veg", "Vegan", "Gluten Free", "Swaminarayan"], cost: 2, ingredients: ["Chickpeas", "Tomatoes", "Spices", "Ginger", "Garlic"], instructions: "Hearty chickpea curry in a tangy onion-tomato gravy.", yt: "https://www.youtube.com/results?search_query=kabitaskitchen+chana+masala", g: "https://www.google.com/search?q=chole+masala+recipe" },
  { id: 16, name: "Chole Bhature", type: "Lunch", diets: ["Veg"], cost: 3, ingredients: ["Chickpeas", "Maida Flour", "Onion"], instructions: "Puffy fried bread served with spicy chickpea curry.", yt: "https://www.youtube.com/results?search_query=ranveer+brar+chole+bhature", g: "https://www.google.com/search?q=delhi+style+chole+bhature" },
  
  { id: 2, name: "Paneer Butter Masala", type: "Dinner", diets: ["Veg", "Gluten Free"], cost: 3, ingredients: ["Paneer", "Cream", "Tomatoes", "Butter", "Yogurt"], instructions: "Velvety cottage cheese cubes in a creamy tomato gravy.", yt: "https://www.youtube.com/results?search_query=kabitaskitchen+paneer+butter+masala", g: "https://www.google.com/search?q=restaurant+style+paneer+butter+masala", img: "file:///Users/nidhidadiya/.gemini/antigravity/brain/a2291ee6-6bcd-49d7-8c6a-d33ea365ac6b/paneer_butter_masala_image_1781330025472.png" },
  { id: 4, name: "Vegetable Biryani", type: "Dinner", diets: ["Veg", "Gluten Free", "Vegan"], cost: 2, ingredients: ["Basmati Rice", "Mixed Vegetables", "Biryani Masala", "Yogurt"], instructions: " Fragrant basmati rice layered with spicy mixed vegetables.", yt: "https://www.youtube.com/results?search_query=ranveer+brar+veg+biryani", g: "https://www.google.com/search?q=hyderabadi+veg+biryani+recipe" },
  { id: 13, name: "Jain Sev Tamatar", type: "Dinner", diets: ["Jain", "Veg", "Swaminarayan"], cost: 1, ingredients: ["Tomatoes", "Sev (Gram flour strands)", "Cumin", "Turmeric", "Green Chilies"], instructions: "A quick Malwa specialty of tangy tomatoes topped with spicy sev.", yt: "https://www.youtube.com/results?search_query=jain+sev+tamatar+recipe", g: "https://www.google.com/search?q=jain+sev+tamatar+curry" },
  { id: 6, name: "Chicken Curry", type: "Dinner", diets: ["Non-Veg", "Gluten Free"], cost: 3, ingredients: ["Chicken", "Onions", "Ginger-Garlic", "Yogurt", "Spices"], instructions: "Classic Indian style chicken on the bone cooked with whole spices.", yt: "https://www.youtube.com/results?search_query=kabitaskitchen+chicken+curry", g: "https://www.google.com/search?q=indian+chicken+curry+home+style" },
  { id: 18, name: "Palak Paneer", type: "Dinner", diets: ["Veg", "Gluten Free", "Swaminarayan"], cost: 2, ingredients: ["Paneer", "Spinach", "Cream", "Spices"], instructions: "Soft paneer cubes in a smooth, fresh spinach puree.", yt: "https://www.youtube.com/results?search_query=ranveer+brar+palak+paneer", g: "https://www.google.com/search?q=dhaba+style+palak+paneer" }
];

const DIET_OPTIONS = {
    "Veg": ["Standard Veg", "Jain", "Vegan", "Swaminarayan", "Gluten Free"],
    "Non-Veg": ["Regular Non-Veg", "Gluten Free"]
};

const BUDGETS = [
  { label: "Economy", value: 1, description: "Budget-friendly home meals" },
  { label: "Standard", value: 2, description: "Balanced variety and taste" },
  { label: "Premium", value: 3, description: "Rich ingredients & variety" }
];

class MealPlanner {
    constructor() {
        this.step = 1;
        this.mainDiet = null;
        this.selectedDiet = null;
        this.selectedBudget = null;
        this.selectedDays = [];
        this.plan = {};
        this.currentDayIndex = 0;

        this.init();
    }

    init() {
        this.setupMainDietSelector();
        this.renderBudgets();
        this.setupEventListeners();
    }

    setupMainDietSelector() {
        const mainChoices = document.querySelectorAll('.main-choice');
        const nextButton = document.getElementById('next-to-budget');
        
        mainChoices.forEach(el => {
            el.addEventListener('click', () => {
                mainChoices.forEach(x => x.classList.remove('selected'));
                el.classList.add('selected');
                this.mainDiet = el.dataset.main;
                this.renderSubDiets(this.mainDiet);
                this.selectedDiet = null;
                if (nextButton) nextButton.disabled = true;
            });
        });
    }

    renderSubDiets(main) {
        const container = document.getElementById('sub-diet-container');
        const grid = document.getElementById('sub-diet-options');
        const nextButton = document.getElementById('next-to-budget');
        if (!container || !grid) return;
        container.style.display = 'block';
        grid.innerHTML = DIET_OPTIONS[main].map(diet => `
            <div class="selectable sub-choice" data-value="${diet}">${diet}</div>
        `).join('');
        grid.querySelectorAll('.sub-choice').forEach(el => {
            el.addEventListener('click', () => {
                grid.querySelectorAll('.sub-choice').forEach(x => x.classList.remove('selected'));
                el.classList.add('selected');
                this.selectedDiet = el.dataset.value;
                if (nextButton) nextButton.disabled = false;
            });
        });
    }

    renderBudgets() {
        const container = document.getElementById('budget-options');
        if (!container) return;
        container.innerHTML = BUDGETS.map(b => `
            <div class="budget-card selectable" data-value="${b.value}">
                <h4>${b.label}</h4>
                <p>${b.description}</p>
            </div>
        `).join('');
        container.querySelectorAll('.budget-card').forEach(el => {
            el.addEventListener('click', () => {
                container.querySelectorAll('.budget-card').forEach(x => x.classList.remove('selected'));
                el.classList.add('selected');
                this.selectedBudget = parseInt(el.dataset.value);
                document.getElementById('next-to-days').disabled = false;
            });
        });
    }

    setupEventListeners() {
        document.getElementById('next-to-budget').onclick = () => this.nextStep();
        document.getElementById('next-to-days').onclick = () => this.nextStep();
        document.getElementById('generate-plan').onclick = () => this.simulateAIBrainstorm();
        document.getElementById('select-all-days').onclick = () => {
            const dayChecks = document.querySelectorAll('#days-selector input');
            dayChecks.forEach(ch => ch.checked = true);
            this.selectedDays = Array.from(dayChecks).map(i => i.value);
        };
        document.getElementById('prev-day').onclick = () => this.navigateDay(-1);
        document.getElementById('next-day').onclick = () => this.navigateDay(1);

        const dayChecks = document.querySelectorAll('#days-selector input');
        dayChecks.forEach(ch => {
            ch.addEventListener('change', () => {
                this.selectedDays = Array.from(dayChecks).filter(i => i.checked).map(i => i.value);
            });
        });
    }

    simulateAIBrainstorm() {
        if (this.selectedDays.length === 0) {
            alert('Please select at least one day!');
            return;
        }
        const overlay = document.getElementById('loading-overlay');
        overlay.style.display = 'flex';
        setTimeout(() => {
            this.generatePlan();
            overlay.style.display = 'none';
            this.nextStep();
        }, 1800);
    }

    generatePlan() {
        let filterTag = this.selectedDiet;
        if (this.selectedDiet === "Standard Veg") filterTag = "Veg";
        if (this.selectedDiet === "Regular Non-Veg") filterTag = "Non-Veg";

        const possibleRecipes = RECIPES.filter(r => 
            r.diets.includes(filterTag) && r.cost <= this.selectedBudget
        );

        if (possibleRecipes.length < 3) {
            possibleRecipes.push(...RECIPES.filter(r => r.diets.includes(filterTag)));
        }

        this.plan = {};
        const usedIds = new Set();
        this.selectedDays.forEach(day => {
            this.plan[day] = {
                Breakfast: this.getRandomUnique(possibleRecipes, 'Breakfast', usedIds),
                Lunch: this.getRandomUnique(possibleRecipes, 'Lunch', usedIds),
                Dinner: this.getRandomUnique(possibleRecipes, 'Dinner', usedIds)
            };
        });
        this.currentDayIndex = 0;
        this.renderResults();
    }

    getRandomUnique(recipes, type, usedIds) {
        const filtered = recipes.filter(r => r.type === type && !usedIds.has(r.id));
        const pool = filtered.length > 0 ? filtered : recipes.filter(r => r.type === type);
        const meal = pool[Math.floor(Math.random() * pool.length)];
        if (meal) usedIds.add(meal.id);
        return meal || recipes.find(r => r.type === type) || recipes[0];
    }

    navigateDay(dir) {
        const newIndex = this.currentDayIndex + dir;
        if (newIndex >= 0 && newIndex < this.selectedDays.length) {
            this.currentDayIndex = newIndex;
            this.renderResults();
        }
    }

    renderResults() {
        document.getElementById('summary-diet').textContent = this.selectedDiet;
        document.getElementById('summary-budget').textContent = 
            BUDGETS.find(b => b.value === this.selectedBudget)?.label || 'Custom';

        const day = this.selectedDays[this.currentDayIndex];
        const meals = this.plan[day];
        const container = document.getElementById('meal-plan-container');
        
        container.innerHTML = `
            <div class="day-plan" style="animation: fadeIn 0.3s ease-out">
                <h3>${day}</h3>
                ${Object.entries(meals).map(([type, meal]) => `
                    <div class="meal-slot expandable" onclick="this.classList.toggle('expanded')">
                        <div class="meal-main-info">
                            <div>
                                <div class="type">${type}</div>
                                <div class="meal-name">${meal.name} ${this.selectedDiet === 'Jain' ? '🌱' : ''}</div>
                            </div>
                            <span class="expand-icon">↓</span>
                        </div>
                        <div class="meal-details">
                            ${meal.img ? `<img src="${meal.img}" class="meal-img" alt="${meal.name}">` : ''}
                            <p class="recipe-text">${meal.instructions}</p>
                            <div class="recipe-links">
                                <a href="${meal.yt}" target="_blank" class="link-btn yt">📺 YouTube</a>
                                <a href="${meal.g}" target="_blank" class="link-btn google">🔍 Google</a>
                            </div>
                        </div>
                    </div>
                `).join('')}
                <p style="text-align: center; margin-top: 1rem; font-size: 0.8rem; color: var(--text-muted);">
                    Day ${this.currentDayIndex + 1} of ${this.selectedDays.length}
                </p>
            </div>
        `;

        document.getElementById('prev-day').style.opacity = this.currentDayIndex === 0 ? '0.3' : '1';
        document.getElementById('next-day').style.opacity = this.currentDayIndex === this.selectedDays.length - 1 ? '0.3' : '1';
        this.renderGroceries();
    }

    renderGroceries() {
        const ingredients = new Map();
        const substitutions = [];
        Object.values(this.plan).forEach(dayMeals => {
            Object.values(dayMeals).forEach(meal => {
                meal.ingredients.forEach(ing => ingredients.set(ing, (ingredients.get(ing) || 0) + 1));
                if (meal.substitutions) {
                    Object.entries(meal.substitutions).forEach(([org, sub]) => {
                        substitutions.push({ original: org, alternative: sub });
                    });
                }
            });
        });
        const groceryList = document.getElementById('grocery-list');
        groceryList.innerHTML = Array.from(ingredients.entries()).map(([ing, count]) => `
            <li class="grocery-item"><span>${ing}</span><span>x${count}</span></li>
        `).join('');
        const seen = new Set();
        const uniqueSubs = substitutions.filter(s => {
            const k = `${s.original}-${s.alternative}`;
            return seen.has(k) ? false : seen.add(k);
        });
        if (uniqueSubs.length > 0) {
            groceryList.innerHTML += `<li style="margin-top: 1rem; font-weight: 600; color: var(--primary);">✨ AI Substitution Tips</li>`;
            groceryList.innerHTML += uniqueSubs.slice(0, 4).map(s => `
                <li class="grocery-item"><span class="sub-note">No ${s.original}? Try ${s.alternative}</span></li>
            `).join('');
        }
    }

    nextStep() {
        document.getElementById(`step-${this.step}`).classList.remove('active');
        this.step++;
        document.getElementById(`step-${this.step}`).classList.add('active');
        window.scrollTo(0, 0);
    }
}
document.addEventListener('DOMContentLoaded', () => { window.app = new MealPlanner(); });
