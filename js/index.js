const recipes = [
  {
    title: "Caprese Sandwich",
    difficulty: "Easy",
    cuisine: "Italian",
    description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    image: "images/photo-1509722747041-616f39b57569.avif",
    rating: 4.5,
    reviews: 189,
    prepTime: "10 min",
    cookTime: "5 min",
    servings: "2 people",
    ingredients: [
      "ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper",
    ],
    steps: [
      "Slice ciabatta bread in half horizontally.",
      "Toast bread lightly until just crispy.",
      "Spread pesto on both sides of bread.",
      "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
      "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
      "Close sandwich, cut in half, and serve immediately.",
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "22g",
      carbs: "48g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg",
    },
    tips: [
      "Use ripe, in-season tomatoes for best flavor",
      "Buffalo mozzarella is traditional but harder to slice",
      "Toast bread lightly - not too crispy",
      "Add prosciutto or salami for a heartier sandwich",
    ],
  },
  //   ^================================================

  {
    title: "Teriyaki Chicken Bowl",
    difficulty: "Medium",
    cuisine: "Japanese",
    description:
      "Savory grilled chicken glazed with teriyaki sauce over steamed rice",
    image: "images/Teriyaki Chicken Bowl.avif",
    rating: 4.7,
    reviews: 241,
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "3 people",
    ingredients: [
      "2 chicken breasts",
      "1/2 cup teriyaki sauce",
      "2 cups cooked jasmine rice",
      "1 cup steamed broccoli",
      "1 carrot, sliced",
      "1 tablespoon sesame seeds",
      "2 green onions, chopped",
    ],
    steps: [
      "Season chicken and grill until fully cooked.",
      "Brush generously with teriyaki sauce while cooking.",
      "Steam broccoli and carrots until tender.",
      "Place rice in bowl and top with sliced chicken.",
      "Add vegetables and drizzle extra sauce on top.",
      "Garnish with sesame seeds and green onions.",
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "38g",
      carbs: "55g",
      fat: "14g",
      fiber: "4g",
      sodium: "720mg",
    },
    tips: [
      "Marinate chicken for deeper flavor",
      "Use brown rice for a healthier option",
      "Add avocado slices for creaminess",
      "Sprinkle chili flakes for heat",
    ],
  },
  //   ^================================================

  {
    title: "Thai Green Curry",
    difficulty: "Medium",
    cuisine: "Thai",
    description: "Creamy coconut curry with vegetables and aromatic spices",
    image: "images/Thai Green Curry.avif",
    rating: 4.8,
    reviews: 310,
    prepTime: "20 min",
    cookTime: "25 min",
    servings: "4 people",
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "1 chicken breast, sliced",
      "1 zucchini, sliced",
      "1 bell pepper",
      "Fresh basil",
      "1 tablespoon fish sauce",
    ],
    steps: [
      "Heat curry paste in a pan.",
      "Add coconut milk and simmer.",
      "Add chicken and cook thoroughly.",
      "Stir in vegetables and cook until tender.",
      "Season with fish sauce.",
      "Garnish with fresh basil and serve with rice.",
    ],
    nutrition: {
      calories: "600 kcal",
      protein: "35g",
      carbs: "40g",
      fat: "32g",
      fiber: "5g",
      sodium: "800mg",
    },
    tips: [
      "Use fresh curry paste for best flavor",
      "Adjust spice level to taste",
      "Add shrimp for variation",
      "Serve with jasmine rice",
    ],
  },
  //   ^================================================

  {
    title: "Margherita Pizza",
    difficulty: "Easy",
    cuisine: "Italian",
    description:
      "Classic pizza topped with tomato sauce, mozzarella, and basil",
    image: "images/Margherita Pizza.avif",
    rating: 4.6,
    reviews: 275,
    prepTime: "15 min",
    cookTime: "15 min",
    servings: "4 people",
    ingredients: [
      "Pizza dough",
      "1/2 cup tomato sauce",
      "200g mozzarella",
      "Fresh basil leaves",
      "Olive oil",
      "Salt",
    ],
    steps: [
      "Preheat oven to 220°C.",
      "Spread tomato sauce over dough.",
      "Add mozzarella slices.",
      "Bake for 12–15 minutes.",
      "Garnish with basil and drizzle olive oil.",
      "Slice and serve.",
    ],
    nutrition: {
      calories: "700 kcal",
      protein: "28g",
      carbs: "85g",
      fat: "25g",
      fiber: "4g",
      sodium: "900mg",
    },
    tips: [
      "Use fresh mozzarella",
      "Bake on a pizza stone",
      "Don't overload with toppings",
      "Add chili oil for spice",
    ],
  },
  //   ^================================================

  {
    title: "Classic Beef Burger",
    difficulty: "Easy",
    cuisine: "American",
    description:
      "Juicy grilled beef patty with fresh toppings in a toasted bun",
    image: "images/Classic Beef Burger.avif",
    rating: 4.4,
    reviews: 198,
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "2 people",
    ingredients: [
      "2 beef patties",
      "2 burger buns",
      "Cheddar cheese slices",
      "Lettuce leaves",
      "Tomato slices",
      "Pickles",
      "Burger sauce",
    ],
    steps: [
      "Season patties with salt and pepper.",
      "Grill until desired doneness.",
      "Toast buns lightly.",
      "Assemble burger with toppings.",
      "Serve immediately.",
    ],
    nutrition: {
      calories: "850 kcal",
      protein: "45g",
      carbs: "50g",
      fat: "55g",
      fiber: "3g",
      sodium: "950mg",
    },
    tips: [
      "Use 80/20 beef for juiciness",
      "Don't press patties while cooking",
      "Let meat rest before serving",
      "Add caramelized onions for flavor",
    ],
  },
  //   ^================================================

  {
    title: "Honey Garlic Salmon",
    difficulty: "Medium",
    cuisine: "Fusion",
    description: "Pan-seared salmon glazed with sweet honey garlic sauce",
    image: "images/Honey Garlic Salmon.avif",
    rating: 4.9,
    reviews: 350,
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "2 people",
    ingredients: [
      "2 salmon fillets",
      "2 tablespoons honey",
      "3 garlic cloves",
      "1 tablespoon soy sauce",
      "1 tablespoon lemon juice",
    ],
    steps: [
      "Season salmon with salt and pepper.",
      "Sear in pan until golden.",
      "Mix honey, garlic, soy sauce, and lemon.",
      "Pour sauce over salmon and simmer.",
      "Serve warm.",
    ],
    nutrition: {
      calories: "450 kcal",
      protein: "40g",
      carbs: "20g",
      fat: "25g",
      fiber: "1g",
      sodium: "600mg",
    },
    tips: [
      "Don't overcook salmon",
      "Use fresh lemon juice",
      "Add chili flakes for spice",
      "Serve with steamed veggies",
    ],
  },
  //   ^================================================

  {
    title: "Caesar Salad",
    difficulty: "Easy",
    cuisine: "Italian",
    description: "Crisp romaine lettuce tossed with creamy Caesar dressing",
    image: "images/Caesar Salad.avif",
    rating: 4.3,
    reviews: 167,
    prepTime: "15 min",
    cookTime: "0 min",
    servings: "2 people",
    ingredients: [
      "Romaine lettuce",
      "Croutons",
      "Parmesan cheese",
      "Caesar dressing",
      "Grilled chicken (optional)",
    ],
    steps: [
      "Wash and chop lettuce.",
      "Add croutons and cheese.",
      "Toss with dressing.",
      "Top with grilled chicken if desired.",
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "18g",
      carbs: "15g",
      fat: "22g",
      fiber: "3g",
      sodium: "550mg",
    },
    tips: [
      "Use fresh lettuce",
      "Chill bowl before serving",
      "Add anchovies for authenticity",
      "Serve immediately after tossing",
    ],
  },
  //   ^================================================

  {
    title: "French Onion Soup",
    difficulty: "Medium",
    cuisine: "French",
    description: "Rich beef broth with caramelized onions and melted cheese",
    image: "images/French Onion Soup.avif",
    rating: 4.6,
    reviews: 140,
    prepTime: "20 min",
    cookTime: "40 min",
    servings: "4 people",
    ingredients: [
      "4 onions, sliced",
      "4 cups beef broth",
      "1 baguette",
      "Gruyère cheese",
      "Butter",
    ],
    steps: [
      "Caramelize onions in butter.",
      "Add broth and simmer.",
      "Toast baguette slices.",
      "Top soup with bread and cheese.",
      "Broil until cheese melts.",
    ],
    nutrition: {
      calories: "550 kcal",
      protein: "20g",
      carbs: "60g",
      fat: "28g",
      fiber: "5g",
      sodium: "870mg",
    },
    tips: [
      "Caramelize onions slowly",
      "Use quality beef broth",
      "Don't skip the broiling step",
      "Serve hot",
    ],
  },
  //   ^================================================

  {
    title: "Chicken Tikka Masala",
    difficulty: "Medium",
    cuisine: "Indian",
    description: "Creamy tomato-based curry with spiced grilled chicken",
    image: "images/Chicken Tikka Masala.avif",
    rating: 4.8,
    reviews: 420,
    prepTime: "25 min",
    cookTime: "30 min",
    servings: "4 people",
    ingredients: [
      "2 chicken breasts",
      "1 cup yogurt",
      "Tikka masala spice mix",
      "400g tomato puree",
      "1/2 cup cream",
    ],
    steps: [
      "Marinate chicken in yogurt and spices.",
      "Grill until cooked.",
      "Simmer tomato puree with spices.",
      "Add cream and grilled chicken.",
      "Serve with basmati rice.",
    ],
    nutrition: {
      calories: "650 kcal",
      protein: "45g",
      carbs: "50g",
      fat: "35g",
      fiber: "6g",
      sodium: "890mg",
    },
    tips: [
      "Marinate overnight for best flavor",
      "Use fresh spices",
      "Add butter for richness",
      "Serve with naan",
    ],
  },
  //   ^================================================

  {
    title: "Shrimp Scampi",
    difficulty: "Easy",
    cuisine: "Italian",
    description: "Garlic butter shrimp served over pasta with lemon zest",
    image: "images/Shrimp Scampi.avif",
    rating: 4.7,
    reviews: 260,
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "3 people",
    ingredients: [
      "300g shrimp",
      "3 garlic cloves",
      "2 tablespoons butter",
      "200g spaghetti",
      "Lemon zest",
      "Parsley",
    ],
    steps: [
      "Cook pasta until al dente.",
      "Sauté garlic in butter.",
      "Add shrimp and cook until pink.",
      "Toss pasta with shrimp mixture.",
      "Garnish with parsley and lemon zest.",
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "35g",
      carbs: "60g",
      fat: "18g",
      fiber: "3g",
      sodium: "640mg",
    },
    tips: [
      "Don't overcook shrimp",
      "Use fresh garlic",
      "Add white wine for depth",
      "Serve immediately",
    ],
  },
];

function getRandomRecipe() {
  var recipeIndex = Math.floor(Math.random() * recipes.length);
  var recipe = recipes[recipeIndex];
  var container = document.getElementById("recipeContainer");

  container.innerHTML = `
  <div class="p-3 p-xl-0">
          <div class="row rounded-5 overflow-hidden">
            <div class="position-relative col-12 col-lg-5 bg-danger p-0">
              <div class=" w-100 h-100">
                <img
                  src="${recipe.image}"
                  alt=""
                  class="w-100 object-fit-cover h-100"
                />
              </div>
              <div
                class="bg-white w-fit position-absolute badge-top rounded-3 px-3 py-1"
              >
                <i class="fa-solid fa-star text-warning"></i>
                <span class="fw-bold">${recipe.rating}</span>
                <p class="d-inline text-body-secondary x-small fw-normal m-0">
                  (${recipe.reviews}} reviews)
                </p>
              </div>
              <div
                class="bg-white position-absolute badge-bottom rounded-3 py-3 px-3 px-md-5"
              >
                <div
                  class="container-md mx-auto d-flex align-items-center gap-xl-4 gap-3 justify-content-between px-5 px-md-0"
                >
                  <div class="text-center">
                    <i class="fa-solid fa-clock text-danger fs-3"></i>
                    <p class="small fw-normal text-body-secondary m-0">
                      Prep Time
                    </p>
                    <p class="fw-bold m-0">${recipe.prepTime}</p>
                  </div>
                  <div class="text-center mx-3">
                    <i class="fa-solid fa-fire text-danger fs-3"></i>
                    <p class="small fw-normal text-body-secondary m-0">
                      Cook Time
                    </p>
                    <p class="fw-bold m-0">${recipe.cookTime}</p>
                  </div>
                  <div class="text-center">
                    <i class="fa-solid fa-users text-primary fs-3"></i>
                    <p class="small fw-normal text-body-secondary m-0">
                      Servings
                    </p>
                    <p class="fw-bold m-0">${recipe.servings}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- ~========================== -->

            <div class="bg-white p-4 col-12 col-lg-7">
              <div class="d-flex justify-content-between align-items-center">
                <div class="p-2">
                  <div
                    class="rounded-pill d-inline p-2 xx-small me-3 badge-easy fw-medium"
                  >
                    ${recipe.difficulty}
                  </div>
                  <div
                    class="badge-italian rounded-pill d-inline p-2 xx-small fw-medium"
                  >
                    ${recipe.cuisine}
                  </div>
                  <h2 class="fw-bold mt-3 section-title">${recipe.title}</h2>
                  <p class="text-body-secondary card-desc">
                    ${recipe.description}
                  </p>
                </div>
                <div class="d-flex">
                  <div class="bg-beig rounded-3 w-fit mx-2 action-box">
                    <i class="fa-solid fa-bookmark text-main action-icon"></i>
                  </div>
                  <div class="bg-beig rounded-3 w-fit mx-2 action-box">
                    <i
                      class="fa-solid fa-share-nodes text-main action-icon"
                    ></i>
                  </div>
                </div>
              </div>
              <!-- Example Code Start-->
              <div id="carouselExampleIndicators" class="carousel slide mt-5">
                <div class="carousel-indicators">
                  <button
                    type="button"
                    data-bs-target="#carouselExampleIndicators"
                    data-bs-slide-to="0"
                    class="active text-"
                    aria-current="true"
                    aria-label="Slide 1"
                    fdprocessedid="l8hlz3"
                  >
                    <h3 class="text-center card-title">
                      <i class="fa-solid fa-list-check"></i> Ingredients
                    </h3>
                  </button>
                  <button
                    type="button"
                    data-bs-target="#carouselExampleIndicators"
                    data-bs-slide-to="1"
                    aria-label="Slide 2"
                    fdprocessedid="nc34w"
                  >
                    <h3 class="text-center card-title">
                      <i class="fa-solid fa-book-open"></i> Instructions
                    </h3>
                  </button>
                  <button
                    type="button"
                    data-bs-target="#carouselExampleIndicators"
                    data-bs-slide-to="2"
                    aria-label="Slide 3"
                    fdprocessedid="oso7ak"
                  >
                    <h3 class="text-center card-title">
                      <i class="fa-solid fa-chart-pie"></i> Nutrition
                    </h3>
                  </button>
                  <button
                    type="button"
                    data-bs-target="#carouselExampleIndicators"
                    data-bs-slide-to="3"
                    aria-label="Slide 4"
                    fdprocessedid="oso7ak"
                  >
                    <h3 class="text-center card-title">
                      <i class="fa-solid fa-lightbulb"></i> Chef's Tips
                    </h3>
                  </button>
                </div>

                <div class="carousel-inner">
                  <div class="carousel-item active px-3 pt-3 h-400">
                    <div
                      class="pt-3 pb-4 border-top border-bottom border-1 border-secondary-subtle mb-3"
                    >
                      <div class="bg-beig rounded-4 p-3 my-3 h-300">
                        <div class="mb-3">
                          <div
                            class="d-inline badge bg-main rounded-circle me-2"
                          >
                            1
                          </div>
                          <span class="text-body-secondary fw-normal fs-6"
                            >${recipe.ingredients[0]}</span
                          >
                        </div>
                        <div class="mb-3">
                          <div
                            class="d-inline badge bg-main rounded-circle me-2"
                          >
                            2
                          </div>
                          <span class="text-body-secondary fw-normal fs-6"
                            >${recipe.ingredients[1]}</span
                          >
                        </div>
                        <div class="mb-3">
                          <div
                            class="d-inline badge bg-main rounded-circle me-2"
                          >
                            3
                          </div>
                          <span class="text-body-secondary fw-normal fs-6">
                            ${recipe.ingredients[2]}</span
                          >
                        </div>
                        <div class="mb-3">
                          <div
                            class="d-inline badge bg-main rounded-circle me-2"
                          >
                            4
                          </div>
                          <span class="text-body-secondary fw-normal fs-6">
                            ${recipe.ingredients[3]}</span
                          >
                        </div>
                        <div class="mb-3">
                          <div
                            class="d-inline badge bg-main rounded-circle me-2"
                          >
                            5
                          </div>
                          <span class="text-body-secondary fw-normal fs-6"
                            >${recipe.ingredients[4]}</span
                          >
                        </div>
                        <div class="mb-3">
                          <div
                            class="d-inline badge bg-main rounded-circle me-2"
                          >
                            6
                          </div>
                          <span class="text-body-secondary fw-normal fs-6"
                            >${recipe.ingredients[5]}</span
                          >
                        </div>
                        <div class="mb-3">
                          <div
                            class="d-inline badge bg-main rounded-circle me-2"
                          >
                            7
                          </div>
                          <span class="text-body-secondary fw-normal fs-6"
                            >${recipe.ingredients[6]}</span
                          >
                        </div>
                        <div class="">
                          <div
                            class="d-inline badge bg-main rounded-circle me-2"
                          >
                            8
                          </div>
                          <span class="text-body-secondary fw-normal fs-6"
                            >${recipe.ingredients[7]}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="carousel-item px-3 pt-3 h-400">
                    <div
                      class="pt-3 pb-4 border-top border-bottom border-1 border-secondary-subtle"
                    >
                      <div class="rounded-4 p-3 my-3 h-300 overflow-y-scroll">
                        <div class="mb-3 d-flex align-items-center">
                          <div
                            class="bg-main rounded-3 me-3 text-white step-number fw-bold"
                          >
                            1
                          </div>
                          <span class="text-body-secondary fw-normal step-text"
                            >${recipe.steps[0]}</span
                          >
                        </div>
                        <div class="step-item d-flex align-items-center">
                          <div
                            class="bg-main rounded-3 me-3 text-white step-number fw-bold"
                          >
                            2
                          </div>
                          <span class="text-body-secondary fw-normal step-text"
                            >${recipe.steps[1]}</span
                          >
                        </div>
                        <div class="step-item d-flex align-items-center">
                          <div
                            class="bg-main rounded-3 me-3 text-white step-number fw-bold"
                          >
                            3
                          </div>
                          <span class="text-body-secondary fw-normal step-text"
                            >${recipe.steps[2]}</span
                          >
                        </div>
                        <div class="step-item d-flex align-items-center">
                          <div
                            class="bg-main rounded-3 me-3 text-white step-number fw-bold"
                          >
                            4
                          </div>
                          <span class="text-body-secondary fw-normal step-text"
                            >${recipe.steps[3]}</span
                          >
                        </div>
                        <div class="step-item d-flex align-items-center">
                          <div
                            class="bg-main rounded-3 me-3 text-white step-number fw-bold"
                          >
                            5
                          </div>
                          <span class="text-body-secondary fw-normal step-text"
                            >${recipe.steps[4]}</span
                          >
                        </div>
                        <div class="my-3 d-flex align-items-center">
                          <div
                            class="bg-main rounded-3 me-3 text-white step-number fw-bold"
                          >
                            6
                          </div>
                          <span class="text-body-secondary fw-normal step-text"
                            >${recipe.steps[5]}</span
                          >
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="carousel-item px-3 pt-3 h-400">
                    <div
                      class="pt-3 pb-4 border-top border-bottom border-1 border-secondary-subtle"
                    >
                      <div
                        class="bg-white overflow-y-auto rounded-4 p-3 my-3 h-300"
                      >
                        <!--




-->

                        <div class="row">
                          <!-- Calories -->
                          <div class="col-12 col-lg-6 px-2 mb-4">
                            <div
                              class="d-flex justify-content-between align-items-center p-3 bg-light rounded-4"
                            >
                              <div class="d-flex align-items-center">
                                <div
                                  class="rounded-3 me-3 p-2 bg-warning-subtle text-warning"
                                >
                                  <i class="fa-solid fa-fire"></i>
                                </div>
                                <span>Calories</span>
                              </div>
                              <div>
                                <span class="fw-bold h6">${recipe.nutrition.calories}</span>
                              </div>
                            </div>
                          </div>

                          <div class="col-12 col-lg-6 px-2 mb-4">
                            <div
                              class="d-flex justify-content-between align-items-center p-3 bg-light rounded-4"
                            >
                              <div class="d-flex align-items-center">
                                <div
                                  class="rounded-3 me-3 p-2 bg-primary-subtle text-primary"
                                >
                                  <i class="fa-solid fa-dumbbell"></i>
                                </div>
                                <span>Protein</span>
                              </div>
                              <div>
                                <span class="fw-bold h6">${recipe.nutrition.protein}</span>
                              </div>
                            </div>
                          </div>

                          <div class="col-12 col-lg-6 px-2 mb-4">
                            <div
                              class="d-flex justify-content-between align-items-center p-3 bg-light rounded-4"
                            >
                              <div class="d-flex align-items-center">
                                <div
                                  class="rounded-3 me-3 p-2 bg-warning-subtle text-warning"
                                >
                                  <i class="fa-solid fa-wheat-awn"></i>
                                </div>
                                <span>Carbohydrates</span>
                              </div>
                              <div>
                                <span class="fw-bold h6">${recipe.nutrition.carbs}</span>
                              </div>
                            </div>
                          </div>

                          <div class="col-12 col-lg-6 px-2 mb-4">
                            <div
                              class="d-flex justify-content-between align-items-center p-3 bg-light rounded-4"
                            >
                              <div class="d-flex align-items-center">
                                <div
                                  class="rounded-3 me-3 p-2 bg-danger-subtle text-danger"
                                >
                                  <i class="fa-solid fa-droplet"></i>
                                </div>
                                <span>Fat</span>
                              </div>
                              <div>
                                <span class="fw-bold h6">${recipe.nutrition.fat}</span>
                              </div>
                            </div>
                          </div>

                          <div class="col-12 col-lg-6 px-2 mb-4">
                            <div
                              class="d-flex justify-content-between align-items-center p-3 bg-light rounded-4"
                            >
                              <div class="d-flex align-items-center">
                                <div
                                  class="rounded-3 me-3 p-2 bg-success-subtle text-success"
                                >
                                  <i class="fa-solid fa-leaf"></i>
                                </div>
                                <span>Fiber</span>
                              </div>
                              <div>
                                <span class="fw-bold h6">${recipe.nutrition.fiber}</span>
                              </div>
                            </div>
                          </div>

                          <div class="col-12 col-lg-6 px-2 mb-4">
                            <div
                              class="d-flex justify-content-between align-items-center p-3 bg-light rounded-4"
                            >
                              <div class="d-flex align-items-center">
                                <div
                                  class="rounded-3 me-3 p-2 bg-info-subtle text-info"
                                >
                                  <i class="fa-solid fa-cube"></i>
                                </div>
                                <span>Sodium</span>
                              </div>
                              <div>
                                <span class="fw-bold h6">${recipe.nutrition.sodium}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <!--


                        -->
                      </div>
                    </div>
                  </div>
                  <div class="carousel-item px-3 pt-3 h-400">
                    <div
                      class="pt-3 pb-4 border-top border-bottom border-1 border-secondary-subtle"
                    >
                      <div class="rounded-4 p-3 my-3 h-300">
                        <div
                          class="p-3 mb-3 rounded-4 border-start border-4 border-warning alert-color"
                        >
                          <div class="d-flex align-items-center">
                            <div
                              class="rounded-circle bg-warning text-white d-flex align-items-center justify-content-center p-1 me-3"
                            >
                              <i class="fa-solid fa-check fs-6"></i>
                            </div>

                            <span class="step-text">
                              ${recipe.tips[0]}
                            </span>
                          </div>
                        </div>
                        <div
                          class="p-3 mb-3 rounded-4 border-start border-4 border-warning alert-color"
                        >
                          <div class="d-flex align-items-center">
                            <div
                              class="rounded-circle bg-warning text-white d-flex align-items-center justify-content-center p-1 me-3"
                            >
                              <i class="fa-solid fa-check fs-6"></i>
                            </div>

                            <span class="step-text">
                              ${recipe.tips[1]}
                            </span>
                          </div>
                        </div>
                        <div
                          class="p-3 mb-3 rounded-4 border-start border-4 border-warning alert-color"
                        >
                          <div class="d-flex align-items-center">
                            <div
                              class="rounded-circle bg-warning text-white d-flex align-items-center justify-content-center p-1 me-3"
                            >
                              <i class="fa-solid fa-check fs-6"></i>
                            </div>

                            <span class="step-text">
                              ${recipe.tips[2]}
                            </span>
                          </div>
                        </div>
                        <div
                          class="p-3 mb-3 rounded-4 border-start border-4 border-warning alert-color"
                        >
                          <div class="d-flex align-items-center">
                            <div
                              class="rounded-circle bg-warning text-white d-flex align-items-center justify-content-center p-1 me-3"
                            >
                              <i class="fa-solid fa-check fs-6"></i>
                            </div>

                            <span class="step-text">
                              ${recipe.tips[3]}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <!-- Example Code End -->
              <button
                class="bg-main text-white fs-6 border-0 px-3 py-2 rounded-3"
                onclick="getRandomRecipe()"
              >
                <i class="fa-solid fa-arrows-rotate"></i> Try Anothor Recipe
              </button>
            </div>
          </div>
        </div>

  `;
}
