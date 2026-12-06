var recipeBody = document.getElementById("recipeBody")


var mealName = document.getElementById("mealName");
var mealDesc = document.getElementById("mealDescription");
var mealImg = document.getElementById("mealImg");
var mealRating1 = document.getElementById("mealRating1");
var mealRating2 = document.getElementById("mealRating2");
var mealPrep = document.getElementById("mealPrep");
var mealCook = document.getElementById("mealCook");
var mealServings = document.getElementById("mealServings");
var mealTags = document.getElementById("mealTags");
var ingredients = document.getElementById("tab-ingredients");
var instructions = document.getElementById("tab-instructions");
var nutrition = document.getElementById("tab-nutrition");
var tips = document.getElementById("tab-tips");
var TryAnotherRecipe = document.getElementById("Try-Another-Recipe");
var mealNoteWrap = document.getElementById("mealNoteWrap");




var meals = [
  {
    name: "Caprese Sandwich",
    description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    image: "./photos/photo-1509722747041-616f39b57569.jfif",
    rating: 4.5,
    reviews: "(189 reviews)",
    tags: ["Easy", "Italian"],
    prep: 10,
    cook: 5,
    servings: 2,
    ingredients: ["1 ciabatta bread", "200g fresh mozzarella, sliced", "2 large tomatoes, sliced", "Fresh basil leaves", "3 tablespoons pesto", "2 tablespoons balsamic glaze", "Olive oil", "Salt and pepper"],
    instructions: ["Slice ciabatta bread in half horizontally.", "Toast bread lightly until just crispy.", "Spread pesto on both sides of bread.", "Layer mozzarella slices, tomato slices, and fresh basil leaves.", "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.", "Close sandwich, cut in half, and serve immediately."],
    nutrition: [[ "fa-solid fa-fire" , "Calories", "480 kcal"], ["fa-solid fa-drumstick-bite","Protein", "22g"], ["fa-solid fa-wheat-awn", "Carbohydrates", "48g"], ["fa-solid fa-droplet", "Fat", "22g"], ["fa-solid fa-seedling", "Fiber", "3g"], ["fa-solid fa-cube","Sodium", "680mg"]],
    tips: ["Use ripe, in-season tomatoes for best flavor", "Buffalo mozzarella is traditional but harder to slice", "Toast bread lightly - not too crispy", "Add prosciutto or salami for a heartier sandwich"]
  },
  {
     name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    image: "./photos/photo-1568901346375-23c9450c58cd.jfif",
    rating: 4.6,
    reviews: "(421 reviews)",
    tags: ["Easy", "American"],
    prep: 15,
    cook: 20,
    servings: 4,
    ingredients: ["500g ground beef (80/20)", "4 burger buns", "4 slices cheddar cheese", "Lettuce leaves", "Tomato slices", "Red onion, sliced", "Pickles", "Burger sauce or condiments"],
    instructions: ["Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.", "Season patties generously with salt and pepper on both sides.", "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.", "Toast burger buns lightly on the grill or in a pan."],
    nutrition: [[ "fa-solid fa-fire" , "Calories", "650 kcal"], ["fa-solid fa-drumstick-bite","Protein", "38g"], ["fa-solid fa-wheat-awn", "Carbohydrates", "42g"], ["fa-solid fa-droplet", "Fat", "35g"], ["fa-solid fa-seedling", "Fiber", "2g"], ["fa-solid fa-cube","Sodium", "920mg"]],
    tips: ["Don't press down on burgers while cooking - keeps them juicy", "Make indent in center to prevent burger from puffing up", "Let patties rest for 2-3 minutes before serving", "Toast buns for better texture and flavorAdd prosciutto or salami for a heartier sandwich"] 
  },
  {
     name: "Shrimp Scampi",
    description: "Garlicky shrimp in white wine butter sauce",
    image: "./photos/photo-1633504581786-316c8002b1b9.jfif",
    rating: 4.8,
    reviews: "(356 reviews)",
    tags: ["Easy", "Seafood"],
    prep: 10,
    cook: 15,
    servings: 2,
    ingredients: ["400g large shrimp, peeled", "300g linguine pasta", "6 cloves garlic, minced", "1/2 cup white wine", "4 tablespoons butter", "2 tablespoons olive oil", "Fresh parsley, chopped","Lemon juice and zest", "Red pepper flakes"],
    instructions: ["Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.", "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.", "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.", "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.","Garnish with parsley, lemon zest, and serve immediately."],
    nutrition: [[ "fa-solid fa-fire" , "Calories", "520 kcal"], ["fa-solid fa-drumstick-bite","Protein", "36g"], ["fa-solid fa-wheat-awn", "Carbohydrates", "54g"], ["fa-solid fa-droplet", "Fat", "18g"], ["fa-solid fa-seedling", "Fiber", "3g"], ["fa-solid fa-cube","Sodium", "620mg"]],
    tips: ["Don't overcook shrimp - they cook very quickly", "Use good quality white wine for best flavor", "Toss pasta in sauce for maximum flavor absorption", "Add extra lemon for bright, fresh taste"] 
  },
  {
     name: "Beef Tacos",
    description: "Flavorful Mexican tacos with seasoned ground beef",
    image: "./photos/photo-1565299585323-38d6b0865b47.jfif",
    rating: 4.6,
    reviews: "(278 reviews)",
    tags: ["Easy", "American"],
    prep: 15,
    cook: 20,
    servings: 4,
    ingredients: ["500g ground beef", "8 taco shells", "1 onion, diced", "2 tablespoons taco seasoning", "Shredded lettuce", "Diced tomatoes", "Shredded cheddar cheese","Sour cream", "Salsa"],
    instructions: ["Heat a large skillet over medium-high heat. Cook ground beef until browned.", "Add diced onion and cook until softened, about 5 minutes.", "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.", "Warm taco shells according to package directions.","Fill each shell with seasoned beef.","Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately."],
    nutrition: [[ "fa-solid fa-fire" , "Calories", "420 kcal"], ["fa-solid fa-drumstick-bite","Protein", "26g"], ["fa-solid fa-wheat-awn", "Carbohydrates", "32g"], ["fa-solid fa-droplet", "Fat", "20g"], ["fa-solid fa-seedling", "Fiber", "4g"], ["fa-solid fa-cube","Sodium", "780mg"]],
    tips: ["Drain excess fat from beef for healthier tacos", "Warm shells in oven for better texture", "Prepare all toppings before cooking beef", "Use ground turkey for a lighter option"] 
  },
  {
     name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: "./photos/photo-1612874742237-6526221588e3.jfif",
    rating: 4.8,
    reviews: "(234 reviews)",
    tags: ["Easy", "Italian"],
    prep: 15,
    cook: 20,
    servings: 4,
    ingredients: ["400g spaghetti pasta", "200g pancetta or guanciale, diced", "4 large eggs", "100g Pecorino Romano cheese, grated", "50g Parmesan cheese, grated", "Freshly ground black pepper", "Salt for pasta water",],
    instructions: ["While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.", "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.", "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.", "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.","Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!"],
    nutrition: [[ "fa-solid fa-fire" , "Calories", "520 kcal"], ["fa-solid fa-drumstick-bite","Protein", "28g"], ["fa-solid fa-wheat-awn", "Carbohydrates", "62g"], ["fa-solid fa-droplet", "Fat", "18g"], ["fa-solid fa-seedling", "Fiber", "3g"], ["fa-solid fa-cube","Sodium", "680mg"]],
    tips: ["Use room temperature eggs for a smoother sauce consistency", "Work quickly when mixing eggs with hot pasta to avoid scrambling", "Reserve extra pasta water - it's the secret to perfect creaminess", "Freshly grated cheese makes all the difference in flavor","Never add cream - authentic carbonara is made with eggs only"] 
  },
  {
     name: "Caesar Salad",
    description: "Classic salad with crispy romaine and creamy dressing",
    image: "./photos/photo-1546793665-c74683f339c1.jfif",
    rating: 4.4,
    reviews: "(198 reviews)",
    tags: ["Easy", "Mediterranean"],
    prep: 15,
    cook: 0,
    servings: 2,
    ingredients: ["1 large romaine lettuce", "1/2 cup Caesar dressing", "1/2 cup parmesan cheese, shaved", "1 cup croutons", "2 anchovy fillets (optional)", "Lemon wedges", "Black pepper",],
    instructions: ["Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.", "Place lettuce in a large salad bowl.", "Add Caesar dressing and toss until evenly coated.", "Add croutons and half the parmesan cheese. Toss gently.","Top with remaining parmesan shavings and anchovies if using.","Serve immediately with lemon wedges and fresh black pepper."],
    nutrition: [[ "fa-solid fa-fire" , "Calories", "320 kcal"], ["fa-solid fa-drumstick-bite","Protein", "12g"], ["fa-solid fa-wheat-awn", "Carbohydrates", "18g"], ["fa-solid fa-droplet", "Fat", "22g"], ["fa-solid fa-seedling", "Fiber", "3g"], ["fa-solid fa-cube","Sodium", "680mg"]],
    tips: ["Use cold, crisp lettuce for best texture", "Make homemade croutons for better flavor", "Add grilled chicken for a complete meal", "Don't dress salad until ready to serve"] 
  },
  {
     name: "Teriyaki Chicken Bowl",
    description: "Sweet and savory chicken over rice with vegetables",
    image: "./photos/photo-1546069901-eacef0df6022.jfif",
    rating: 4.7,
    reviews: "(367 reviews)",
    tags: ["Easy", "Mediterranean"],
    prep: 15,
    cook: 20,
    servings: 2,
    ingredients: ["400g chicken thighs, sliced", "1/2 cup teriyaki sauce", "2 cups cooked rice", "1 broccoli head, florets", "1 carrot, julienned", "Sesame seeds", "Green onions, sliced","1 tablespoon sesame oil"],
    instructions: ["Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.", "Meanwhile, steam broccoli and carrots until tender-crisp.", "Divide rice between bowls.", "Top with teriyaki chicken and steamed vegetables.","Garnish with sesame seeds and green onions. Serve hot."],
    nutrition: [[ "fa-solid fa-fire" , "Calories", "540 kcal"], ["fa-solid fa-drumstick-bite","Protein", "42g"], ["fa-solid fa-wheat-awn", "Carbohydrates", "58g"], ["fa-solid fa-droplet", "Fat", "14g"], ["fa-solid fa-seedling", "Fiber", "4g"], ["fa-solid fa-cube","Sodium", "1240mg"]],
    tips: ["Use chicken thighs for juicier meat", "Make homemade teriyaki sauce for better flavor control", "Add edamame for extra protein", "Meal prep by cooking rice and chicken ahead"] 
  },
  {
     name: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables",
    image: "./photos/photo-1603133872878-684f208fb84b.jfif",
    rating: 4.5,
    reviews: "(324 reviews)",
    tags: ["Easy", "Asian"],
    prep: 15,
    cook: 15,
    servings: 4,
    ingredients: ["500g chicken breast, sliced", "2 bell peppers, sliced", "1 broccoli head, florets", "2 carrots, julienned", "3 tablespoons soy sauce", "2 tablespoons oyster sauce", "1 tablespoon sesame oil","2 cloves garlic, minced","Fresh ginger, grated"],
    instructions: ["Mix soy sauce, oyster sauce, and sesame oil for the sauce.", "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.", "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.", "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.","Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.","Serve immediately over steamed rice or noodles."],
    nutrition: [[ "fa-solid fa-fire" , "Calories", "320 kcal"], ["fa-solid fa-drumstick-bite","Protein", "34g"], ["fa-solid fa-wheat-awn", "Carbohydrates", "18g"], ["fa-solid fa-droplet", "Fat", "12g"], ["fa-solid fa-seedling", "Fiber", "5g"], ["fa-solid fa-cube","Sodium", "840mg"]],
    tips: ["Cut all ingredients before starting to cook", "Keep heat high for authentic stir-fry texture", "Don't overcrowd the wok or vegetables will steam", "Add cashews or peanuts for extra crunch"] 
  },
  {
     name: "Pad Thai",
    description: "Popular Thai stir-fried noodles with shrimp and peanuts",
    image: "./photos/photo-1559314809-0d155014e29e.jfif",
    rating: 4.8,
    reviews: "(445 reviews)",
    tags: ["Intermediate", "Asian"],
    prep: 20,
    cook: 15,
    servings: 2,
    ingredients: ["200g rice noodles", "200g shrimp, peeled", "2 eggs", "3 tablespoons tamarind paste", "2 tablespoons fish sauce", "1 tablespoon palm sugar", "Bean sprouts","Crushed peanuts","Lime wedges and cilantro"],
    instructions: ["Soak rice noodles in warm water for 30 minutes. Drain and set aside.", "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.", "Heat wok over high heat. Scramble eggs and set aside.", "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.","Add scrambled eggs and bean sprouts. Toss everything together.","Serve topped with crushed peanuts, lime wedges, and cilantro."],
    nutrition: [[ "fa-solid fa-fire" , "Calories", "540 kcal"], ["fa-solid fa-drumstick-bite","Protein", "32g"], ["fa-solid fa-wheat-awn", "Carbohydrates", "62g"], ["fa-solid fa-droplet", "Fat", "16g"], ["fa-solid fa-seedling", "Fiber", "4g"], ["fa-solid fa-cube","Sodium", "1120mg"]],
    tips: ["Don't oversoak noodles or they'll be mushy", "Cook on high heat for authentic wok flavor", "Balance sweet, sour, and salty flavors", "Prepare all ingredients before starting to cook"] 
  },
  {
     name: "Honey Garlic Salmon",
    description: "Pan-seared salmon with a sweet and savory glaze",
    image: "./photos/photo-1467003909585-2f8a72700288.jfif",
    rating: 4.9,
    reviews: "(187 reviews)",
    tags: ["Easy", "Seafood"],
    prep: 10,
    cook: 15,
    servings: 2,
    ingredients: ["2 salmon fillets (6oz each)", "3 tablespoons honey", "2 tablespoons soy sauce", "4 cloves garlic, minced", "1 tablespoon olive oil", "1 teaspoon fresh ginger, grated", "Sesame seeds for garnish","Green onions, sliced"],
    instructions: ["Pat salmon fillets dry with paper towels. Season with salt and pepper.", "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.", "Heat olive oil in a large skillet over medium-high heat.", "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.","Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.","Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice."],
    nutrition: [[ "fa-solid fa-fire" , "Calories", "380 kcal"], ["fa-solid fa-drumstick-bite","Protein", "35g"], ["fa-solid fa-wheat-awn", "Carbohydrates", "28g"], ["fa-solid fa-droplet", "Fat", "14g"], ["fa-solid fa-seedling", "Fiber", "0g"], ["fa-solid fa-cube","Sodium", "720mg"]],
    tips: ["Don't overcook salmon - it should be slightly pink in the center", "Use wild-caught salmon for best flavor and nutrition", "Let the sauce caramelize slightly for deeper flavor", "Pair with steamed broccoli or asparagus for a complete meal"] 
  },
  {
     name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    note:"This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    image: "./photos/photo-1574071318508-1cdbab80d002.jfif",
    rating: 4.9,
    reviews: "(512 reviews)",
    tags: ["Intermediate", "Italian"],
    prep: 90,
    cook: 12,
    servings: 2,
    ingredients: ["300g pizza dough", "200g crushed tomatoes", "250g fresh mozzarella", "Fresh basil leaves", "2 tablespoons olive oil", "2 cloves garlic, minced", "Salt and pepper to taste","Parmesan cheese for topping"],
    instructions: ["Let pizza dough come to room temperature and rest for 1 hour.", "Preheat oven to maximum temperature (usually 250°C/480°F).", "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.", "Roll out dough on a floured surface to desired thickness.","Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.","Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan."],
    nutrition: [[ "fa-solid fa-fire" , "Calories", "580 kcal"], ["fa-solid fa-drumstick-bite","Protein", "24g"], ["fa-solid fa-wheat-awn", "Carbohydrates", "68g"], ["fa-solid fa-droplet", "Fat", "22g"], ["fa-solid fa-seedling", "Fiber", "4g"], ["fa-solid fa-cube","Sodium", "920mg"]],
    tips: ["Use a pizza stone for crispier crust", "Don't overload with toppings - less is more", "Add basil after baking to keep it fresh", "Let dough rest properly for best texture"] 
  },
  {
     name: "BBQ Pulled Pork",
    description: "Slow-cooked tender pork in smoky barbecue sauce",
    note:"This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    image: "./photos/photo-1529692236671-f1f6cf9683ba.jfif",
    rating: 4.7,
    reviews: "(412 reviews)",
    tags: ["Easy", "American"],
    prep: 15,
    cook: 240,
    servings: 4,
    ingredients: ["1kg pork shoulder", "1 cup BBQ sauce", "1/2 cup apple cider vinegar", "2 tablespoons brown sugar", "1 tablespoon paprika", "1 tablespoon garlic powder", "Burger buns","Coleslaw for serving"],
    instructions: ["Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.", "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.", "Cook on low for 8 hours or high for 4 hours until meat is very tender.", "Remove pork and shred with two forks. Discard excess fat.","Return shredded pork to slow cooker, mix with BBQ sauce.","Serve on toasted buns with coleslaw on top."],
    nutrition: [[ "fa-solid fa-fire" , "Calories", "620 kcal"], ["fa-solid fa-drumstick-bite","Protein", "48g"], ["fa-solid fa-wheat-awn", "Carbohydrates", "52g"], ["fa-solid fa-droplet", "Fat", "22g"], ["fa-solid fa-seedling", "Fiber", "3g"], ["fa-solid fa-cube","Sodium", "1180mg"]],
    tips: ["Use pork shoulder for best results - it stays moist", "Let pork rest before shredding for juicier meat", "Make your own BBQ sauce for better flavor", "Leftovers freeze well for up to 3 months"] 
  },
  {
     name: "Vegetable Curry",
    description: "Hearty vegetarian curry with coconut milk",
    note:"This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    image: "./photos/photo-1585032226651-759b368d7246.jfif",
    rating: 4.6,
    reviews: "(289 reviews)",
    tags: ["Easy", "Asian"],
    prep: 20,
    cook: 30,
    servings: 4,
    ingredients: ["2 potatoes, cubed", "1 cauliflower, florets", "2 carrots, sliced", "1 can chickpeas", "400ml coconut milk", "3 tablespoons curry powder", "1 onion, diced,", "3 cloves garlic, minced","Fresh spinach"],
    instructions: ["Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.", "Add potatoes and carrots, cook for 5 minutes.", "Pour in coconut milk and 1 cup water. Bring to simmer.", "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.","Stir in fresh spinach and cook until wilted.","Serve hot over basmati rice or with naan bread."],
    nutrition: [[ "fa-solid fa-fire" , "Calories", "380 kcal"], ["fa-solid fa-drumstick-bite","Protein", "14g"], ["fa-solid fa-wheat-awn", "Carbohydrates", "48g"], ["fa-solid fa-droplet", "Fat", "16g"], ["fa-solid fa-seedling", "Fiber", "12g"], ["fa-solid fa-cube","Sodium", "480mg"]],
    tips: ["Add vegetables in order of cooking time needed", "Adjust curry powder amount to taste", "Use full-fat coconut milk for creamier curry", "Add protein like tofu or paneer if desired"] 
  },
];


var recipeBody = document.getElementById("recipeBody")

var currentIndex = -1;

function showRandomMeal() {
  var randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * meals.length);
  } while (randomIndex === currentIndex && meals.length > 1);

  currentIndex = randomIndex;
  showRecipe(meals[randomIndex]);
}

showRandomMeal();

TryAnotherRecipe.addEventListener("click", showRandomMeal);

function showRecipe(meal) {

    mealName.textContent = meal.name;
    mealDesc.textContent = meal.description;
    mealImg.src = meal.image;
    mealRating1.textContent = meal.rating;
    mealRating2.textContent = meal.reviews;
    mealPrep.textContent = meal.prep + " min";
    mealCook.textContent = meal.cook + " min";
    mealServings.textContent = meal.servings + " people";

    var tagsHtml = "";
    for (var i = 0; i < meal.tags.length; i++) {
        tagsHtml += "<span class='me-2'>" + meal.tags[i] + "</span>";
    }
    mealTags.innerHTML = tagsHtml;


    var ingHtml = "";
    for (var i = 0; i < meal.ingredients.length; i++) {
        ingHtml += "<div class='ingredient'><span>" + (i + 1) + "</span><p>" + meal.ingredients[i] + "</p></div>";
    }
    ingredients.innerHTML = ingHtml;

    var insHtml = "";
    for (var i = 0; i < meal.instructions.length; i++) {
    insHtml += "<div class='instruction'><i>" + (i + 1) + "</i><p>" + meal.instructions[i] + "</p></div>";
    }
    instructions.innerHTML = insHtml;

    var nutHtml = "";
    for (var i = 0; i < meal.nutrition.length; i++) {
    nutHtml += "<div class='nutrition-item'><span><i class='" + meal.nutrition[i][0] + "'></i>" + meal.nutrition[i][1] + "</span><strong>" + meal.nutrition[i][2] + "</strong></div>";
    }
    nutrition.innerHTML = nutHtml;

    var tipsHtml = "";
    for (var i = 0; i < meal.tips.length; i++) {
    tipsHtml += "<div class='chef-tip'><i class='fa-solid fa-circle-check'></i>" + meal.tips[i] + "</div>";
    }

    tips.innerHTML = tipsHtml;



    if (meal.note) {
        mealNoteWrap.innerHTML = "<div class='note py-2 px-3 mb-2 d-flex gap-2 rounded-2'><i class='fa-solid fa-triangle-exclamation' style='color: rgb(237, 10, 10);'></i><div><h3 class='text-danger m-0'>Extended Preparation Time</h3><p class='m-0'>" + meal.note + "</p></div></div>";
        mealNoteWrap.style.display = "block";
    } else {
        mealNoteWrap.innerHTML = "";
        mealNoteWrap.style.display = "none";
    }
}

showMeal(meals[Math.floor(Math.random() * meals.length)]);


// TryAnotherRecipe.addEventListener("click", 
//     function () {
//   var randomIndex = Math.floor(Math.random() * meals.length);
//   showMeal(meals[randomIndex]);
// });