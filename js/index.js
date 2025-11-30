// our code
// list of our objects(meals)
var mealList=[
{
    img:{
        path:"images/Teriyaki Chicken Bowl.avif",
        rate:"4.7",
        revews:"367",
        prepTime:"15",
        cookTime:"20",
        servings:"2",
    },
    mealLevel:"Easy",
    mealKind:"Asian",
    mealAddress:"Teriyaki Chicken Bowl",
    mealDesc:"Sweet and savory chicken over rice with vegetables",
    ingredients:{
        ingredient:["400g chicken thighs, sliced",
            "1/2 cup teriyaki sauce",
            "2 cups cooked rice",
            "1 broccoli head, florets",
            "1 carrot, julienned",
            "Sesame seeds",
            "Green onions, sliced",
            "1 tablespoon sesame oil"
        ]
    },
    instructions:{
        instruction:["Heat sesame oil in a pan. Cook chicken until browned on all sides.",
            "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
            "Meanwhile, steam broccoli and carrots until tender-crisp.",
            "Divide rice between bowls.",
            "Top with teriyaki chicken and steamed vegetables.",
            "Garnish with sesame seeds and green onions. Serve hot."
        ],
    },
    nutrition:{
        Calories:"540 kcal",
        protein:"42g",
        carbohydrates:"58g",
        fat:"14g",
        fiber:"4g",
        sodium:"1240mg",
    },
    chefTipes:{
         chefTipe:["Use chicken thighs for juicier meat",
            "Make homemade teriyaki sauce for better flavor control",
            "Add edamame for extra protein",
            "Add edamame for extra protein"],
    }
},
{
    img:{
        path:"images/Creamy Spaghetti Carbonara.avif",
        rate:"4.8",
        revews:"234",
        prepTime:"15",
        cookTime:"20",
        servings:"4",
    },
    mealLevel:"Easy",
    mealKind:"Italian",
    mealAddress:"Creamy Spaghetti Carbonara",
    mealDesc:"A classic Italian pasta dish with eggs, cheese, and pancetta",
    ingredients:{
        ingredient:["400g spaghetti pasta",
            "200g pancetta or guanciale, diced",
            "4 large eggs",
            "100g Pecorino Romano cheese, grated",
            "50g Parmesan cheese, grated",
            "Freshly ground black pepper",
            "Salt for pasta water"
        ]
    },
    instructions:{
        instruction:["Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
            "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
            "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
            "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
            "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
            "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!"
        ],
    },
    nutrition:{
        Calories:"520 kcal",
        protein:"28g",
        carbohydrates:"62g",
        fat:"18g",
        fiber:"3g",
        sodium:"680mg",
    },
    chefTipes:{
         chefTipe:["Use room temperature eggs for a smoother sauce consistency",
            "Work quickly when mixing eggs with hot pasta to avoid scrambling",
            "Reserve extra pasta water - it's the secret to perfect creaminess",
            "Freshly grated cheese makes all the difference in flavor",
            "Never add cream - authentic carbonara is made with eggs only"
        ],
    }
},
{
    img:{
        path:"images/Thai Green Curry.avif",
        rate:"4.7",
        revews:"312",
        prepTime:"15",
        cookTime:"25",
        servings:"4",
    },
    mealLevel:"Intermediate",
    mealKind:"Asian",
    mealAddress:"Thai Green Curry",
    mealDesc:"Vibrant and aromatic curry with vegetables and coconut milk",
    ingredients:{
        ingredient:["2 tablespoons green curry paste",
            "400ml coconut milk",
            "300g chicken breast, sliced",
            "1 red bell pepper, sliced",
            "100g green beans",
            "1 eggplant, cubed",
            "2 tablespoons fish sauce",
            "1 tablespoon palm sugar",
            "Fresh Thai basil leaves"
        ]
    },
    instructions:{
        instruction:["Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
            "Add half the coconut milk and stir to combine with the curry paste.",
            "Add sliced chicken and cook until no longer pink, about 5 minutes.",
            "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
            "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
            "Stir in fresh Thai basil leaves. Serve hot with jasmine rice"
        ],
    },
    nutrition:{
        Calories:"420 kcal",
        protein:"26g",
        carbohydrates:"22g",
        fat:"26g",
        fiber:"5g",
        sodium:"890mg",
    },
    chefTipes:{
         chefTipe:["Adjust spice level by using more or less curry paste",
            "Add vegetables in stages based on cooking time needed",
            "Fresh Thai basil is essential for authentic flavor",
            "Use full-fat coconut milk for richest, creamiest sauce"
        ],
    }
},
{
    img:{
        path:"images/Lasagna Bolognese.avif",
        rate:"4.9",
        revews:"478",
        prepTime:"30",
        cookTime:"90",
        servings:"4",
    },
    mealLevel:"Intermediate",
    mealKind:"Italian",
    mealAddress:"Lasagna Bolognese",
    mealDesc:"Layered Italian pasta with rich meat sauce and béchamel",
    ingredients:{
        ingredient:["12 lasagna sheets",
            "500g ground beef",
            "400g canned tomatoes",
            "1 onion, diced",
            "2 carrots, diced",
            "500ml béchamel sauce",
            "200g mozzarella, grated",
            "100g parmesan cheese",
            "Fresh basil"
        ]
    },
    instructions:{
        instruction:["Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
            "Cook lasagna sheets according to package directions. Drain and set aside.",
            "Preheat oven to 180°C (350°F).",
            "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
            "Top final layer with béchamel, mozzarella, and parmesan cheese.",
            "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving."
        ],
    },
    nutrition:{
        Calories:"680 kcal",
        protein:"42g",
        carbohydrates:"58g",
        fat:"28g",
        fiber:"6g",
        sodium:"920mg",
    },
    chefTipes:{
         chefTipe:["Make bolognese sauce a day ahead for better flavor",
            "Don't skip the resting time after baking",
            "Use fresh pasta sheets for best texture",
            "Freeze leftovers in individual portions"
        ],
    }
},
{
    img:{
        path:"images/Shrimp Scampi.avif",
        rate:"4.8",
        revews:"356",
        prepTime:"10",
        cookTime:"15",
        servings:"2",
    },
    mealLevel:"Easy",
    mealKind:"Seafood",
    mealAddress:"Shrimp Scampi",
    mealDesc:"Garlicky shrimp in white wine butter sauce",
    ingredients:{
        ingredient:["400g large shrimp, peeled",
            "300g linguine pasta",
            "6 cloves garlic, minced",
            "1/2 cup white wine",
            "4 tablespoons butter",
            "2 tablespoons olive oil",
            "Fresh parsley, chopped",
            "Lemon juice and zest",
            "Red pepper flakes"
        ]
    },
    instructions:{
        instruction:["Cook linguine according to package directions. Reserve 1 cup pasta water.",
            "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
            "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
            "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
            "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
            "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
            "Garnish with parsley, lemon zest, and serve immediately."
        ],
    },
    nutrition:{
        Calories:"520 kcal",
        protein:"36g",
        carbohydrates:"54g",
        fat:"18g",
        fiber:"3g",
        sodium:"620mg",
    },
    chefTipes:{
         chefTipe:["Don't overcook shrimp - they cook very quickly",
            "Use good quality white wine for best flavor",
            "Toss pasta in sauce for maximum flavor absorption",
            "Add extra lemon for bright, fresh taste"
        ],
    }
},
{
    img:{
        path:"images/Vegetable Curry.avif",
        rate:"4.6",
        revews:"289",
        prepTime:"20",
        cookTime:"30",
        servings:"4",
    },
    mealLevel:"Easy",
    mealKind:"Asian",
    mealAddress:"Vegetable Curry",
    mealDesc:"Hearty vegetarian curry with coconut milk",
    ingredients:{
        ingredient:["2 potatoes, cubed",
            "1 cauliflower, florets",
            "2 carrots, sliced",
            "1 can chickpeas",
            "400ml coconut milk",
            "3 tablespoons curry powder",
            "1 onion, diced",
            "3 cloves garlic, minced",
            "Fresh spinach"
        ]
    },
    instructions:{
        instruction:["Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
            "Add potatoes and carrots, cook for 5 minutes.",
            "Pour in coconut milk and 1 cup water. Bring to simmer.",
            "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
            "Stir in fresh spinach and cook until wilted.",
            "Serve hot over basmati rice or with naan bread."
        ],
    },
    nutrition:{
        Calories:"380 kcal",
        protein:"14g",
        carbohydrates:"48g",
        fat:"16g",
        fiber:"12g",
        sodium:"480mg",
    },
    chefTipes:{
         chefTipe:["Add vegetables in order of cooking time needed",
            "Adjust curry powder amount to taste",
            "Use full-fat coconut milk for creamier curry",
            "Add protein like tofu or paneer if desired"
        ],
    }
},
{
    img:{
        path:"images/BBQ Pulled Pork.avif",
        rate:"4.7",
        revews:"412",
        prepTime:"15",
        cookTime:"240",
        servings:"4",
    },
    mealLevel:"Easy",
    mealKind:"American",
    mealAddress:"BBQ Pulled Pork",
    mealDesc:"Slow-cooked tender pork in smoky barbecue sauce",
    ingredients:{
        ingredient:["1kg pork shoulder",
            "1 cup BBQ sauce",
            "1/2 cup apple cider vinegar",
            "2 tablespoons brown sugar",
            "1 tablespoon paprika",
            "1 tablespoon garlic powder",
            "Burger buns",
            "Coleslaw for serving"
        ]
    },
    instructions:{
        instruction:["Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
            "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
            "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
            "Remove pork and shred with two forks. Discard excess fat.",
            "Return shredded pork to slow cooker, mix with BBQ sauce.",
            "Serve on toasted buns with coleslaw on top."
        ],
    },
    nutrition:{
        Calories:"620 kcal",
        protein:"48g",
        carbohydrates:"52g",
        fat:"22g",
        fiber:"3g",
        sodium:"1180mg",
    },
    chefTipes:{
         chefTipe:["Use pork shoulder for best results - it stays moist",
            "Let pork rest before shredding for juicier meat",
            "Make your own BBQ sauce for better flavor",
            "Leftovers freeze well for up to 3 months"
        ],
    }
}];
//choose A meal randomly
//function for display elements in html
function display (){
var stringArray = mealList;
var randomIndex = Math.floor(Math.random() * stringArray.length);
var randomString = stringArray[randomIndex];
     var meals="";
    for(var i=0; i<1;i++){
        meals+=`
        <div class="left-said col-lg-5 p-0">
              <div class="img-home position-relative ">
                <img src="${randomString.img.path}" class="w-100 object-fit-cover " alt="">
                <p class="position-absolute img-top z-3 py-2 px-3 bg-light rounded-pill">
                <span><i class="fa-solid fa-star"></i></span>
                <span>${randomString.img.rate}</span>
                (${randomString.img.revews} reviews)
                </p>
                <div class="iamge-bottom w-100 position-absolute ">
                <div class="img-bottom d-flex py-4 align-items-center justify-content-around bg-light rounded-4">
                  <div class="foot-part text-center">
                    <span><i class="fa-solid fa-clock"></i></span>
                    <p class="m-0">Prep Time</p>
                    <span>${randomString.img.prepTime} min</span>
                  </div>
                  <div class="foot-part text-center">
                    <span><i class="fa-solid fa-fire-burner"></i></span>
                    <p class="m-0">Cook Time</p>
                    <span>${randomString.img.cookTime}  min</span>
                  </div>
                  <div class="foot-part text-center">
                    <span><i class="fa-solid fa-users"></i></span>
                    <p class="m-0">Servings</p>
                    <span>${randomString.img.servings} people</span>
                  </div>
                </div>
                </div>
              </div>
            </div>
            <div class="right-said col-lg-7  pt-4 pb-5 px-sm-4" style="height: 750px;">
              <div class="rigth-header">
                <div class="header-icon text-end">
                <button class="button-icon border-0 rounded-3 me-2"><i class="fa-solid fa-bookmark"></i></button>
                <button class="button-icon border-0 rounded-3"><i class="fa-solid fa-share-nodes"></i></button>
                </div>
                <span class="me-2 rounded-pill">${randomString.mealLevel}</span>
                <span class=" rounded-pill">${randomString.mealKind}</span>
                <div class="d-flex justify-content-between mt-3  ">
                <h1>${randomString.mealAddress}</h1>
                <div class="header-icon">
                <button class="button-icon border-0 rounded-3 me-2"><i class="fa-solid fa-bookmark"></i></button>
                <button class="button-icon border-0 rounded-3"><i class="fa-solid fa-share-nodes"></i></button>
                </div>
              </div>
              <p>${randomString.mealDesc}</p>
              </div>
            
               <div id="message"></div>
              <div class="rigth-body mt-5">
                <ul class="nav justify-content-around nav-tabs pb-4 " id="myTab" role="tablist">
                  <li class="nav-item" role="presentation">
                    <button class="nav-link active" id="ingredients-tab" data-bs-toggle="tab" data-bs-target="#ingredients-tab-pane" type="button" role="tab" aria-controls="ingredients-tab-pane" aria-selected="true"><span class="me-1"><i class="fa-solid fa-list-check"></i></span> Ingredients </button>
                  </li>
                  <li class="nav-item" role="presentation">
                    <button class="nav-link " id="instruction-tab" data-bs-toggle="tab" data-bs-target="#instructions-tab-pane" type="button" role="tab" aria-controls="instructions-tab-pane" aria-selected="false"><span class="me-1"><i class="fa-solid fa-book-open"></i></span>Instructions</button>
                  </li>
                  <li class="nav-item" role="presentation">
                    <button class="nav-link" id="nutrition-tab" data-bs-toggle="tab" data-bs-target="#nutrition-tab-pane" type="button" role="tab" aria-controls="nutrition-tab-pane" aria-selected="false"><span class="me-1"><i class="fa-solid fa-chart-pie"></i></span> Nutrition</button>
                  </li>
                  <li class="nav-item" role="presentation">
                    <button class="nav-link" id="chef-tab" data-bs-toggle="tab" data-bs-target="#chef-tab-pane" type="button" role="tab" aria-controls="chef-tab-pane" aria-selected="false"><span class="me-1"><i class="fa-solid fa-lightbulb"></i></span>Chef's Tips</button>
                  </li>
                  
                </ul>
                <div class="tab-content  pb-3  border-1 border-bottom " style="height:380px ;"  id="myTabContent">
                  <div class="tab-pane rounded-4 my-4 p-4 pb-3   fade show active"style="height: 350px;" id="ingredients-tab-pane" role="tabpanel" aria-labelledby="ingredients-tab" tabindex="0">
                    <div id="ingred">
                    </div>
                  </div>
                  <div class="tab-pane rounded-4 my-4 py-4 fade" id="instructions-tab-pane" role="tabpanel"style="height: 350px;" aria-labelledby="instructions-tab" tabindex="0">
                    <div id="instrac"></div>
                  </div>
                  <div class="tab-pane   rounded-4 my-4 py-4 fade" id="nutrition-tab-pane" role="tabpanel" style="height: 350px;"  aria-labelledby="nutrition-tab" tabindex="0">
                    <div class="row w-100">
                      <div class="col-md-6 mb-3 mb-md-0  ">
                        <div class="nurition  rounded-3 d-flex justify-content-between align-items-center">
                          <div class="d-flex gap-2 align-items-center">
                            <span class="fire rounded-2 p-2"><i class="fa-solid fa-fire"></i></span>
                            <p class="m-0">Calories</p>
                          </div>
                          <p class="m-0">${randomString.nutrition.Calories}</p>
                        </div>
                      </div>
                      <div class="col-md-6">
                        <div class="nurition rounded-3 d-flex justify-content-between align-items-center">
                          <div class="d-flex gap-2 align-items-center">
                            <span class="dumbbell rounded-2 p-2"><i class="fa-solid fa-dumbbell"></i></span>
                            <p class="m-0">Protein</p>
                          </div>
                          <p class="m-0">${randomString.nutrition.protein}</p>
                        </div>
                      </div>
                    </div>
                    <div class="row mt-3 w-100">
                      <div class="col-md-6 mb-3 mb-md-0 ">
                        <div class=" nurition  rounded-3 d-flex justify-content-between align-items-center">
                          <div class="d-flex gap-2 align-items-center">
                            <span class="wheat-awn rounded-2 p-2" ><i class="fa-solid fa-wheat-awn"></i></span>
                            <p class="m-0">Carbohydrates</p>
                          </div>
                          <p class="m-0">${randomString.nutrition.carbohydrates}</p>
                        </div>
                      </div>
                      <div class="col-md-6">
                        <div class="nurition  rounded-3 d-flex justify-content-between align-items-center">
                          <div class="d-flex gap-2 align-items-center">
                            <span class="droplet rounded-2 p-2"><i class="fa-solid fa-droplet"></i></span>
                            <p class="m-0">Fat</p>
                          </div>
                          <p class="m-0">${randomString.nutrition.fat}</p>
                        </div>
                      </div>
                    </div>
                    <div class="row mt-3 w-100">
                      <div class="col-md-6 mb-3 mb-md-0 ">
                        <div class="nurition  rounded-3 d-flex justify-content-between align-items-center">
                          <div class="d-flex gap-2 align-items-center">
                            <span class="seedling rounded-2 p-2"><i class="fa-solid fa-seedling"></i></span>
                            <p class="m-0">Fiber</p>
                          </div>
                          <p class="m-0">${randomString.nutrition.fiber}</p>
                        </div>
                      </div>
                      <div class="col-md-6 ">
                        <div class="nurition  rounded-3 d-flex justify-content-between align-items-center">
                          <div class="d-flex gap-2 align-items-center">
                            <span class="cube rounded-2 p-2"><i class="fa-solid fa-cube"></i></span>
                            <p class="m-0">Sodium</p>
                          </div>
                          <p class="m-0">${randomString.nutrition.sodium}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="tab-pane rounded-4 my-4  fade" id="chef-tab-pane" role="tabpanel"style="height: 350px;"  aria-labelledby="chef-tab" tabindex="0">
                    <div id="tips"></div>
                  </div>
                </div>
              </div>
              <button class="rounded-4 try" onclick="display();">
                <span class="me-1"><i class="fa-solid fa-rotate" ></i></span>
                Try Another Recipe</button>
            </div>
         `
    }
    document.getElementById("my-row").innerHTML=meals;
    displayMessage(randomString);
    displayIngredients(randomString);
    displayInstructions(randomString);
    displayChifTips(randomString);
}
display();
// function for display Ingredients
function displayIngredients(randomString){ 
    var ingred="";
    for(var i=0; i<randomString.ingredients.ingredient.length;i++){
      ingred+=` <div class="d-flex align-items-center gap-2 mb-3">
            <span>${i+1}</span>
            <p class="m-0">${randomString.ingredients.ingredient[i]}</p>
        </div>`
    }
    document.getElementById("ingred").innerHTML=ingred;

}

// function for display Instructions
function displayInstructions(randomString){ 
    var instrac="";
    for(var i=0; i<randomString.instructions.instruction.length;i++){
      instrac+=` <div class="d-flex align-items-center gap-2 mb-3">
            <span>${i+1}</span>
            <p class="m-0">${randomString.instructions.instruction[i]}</p>
        </div>`
    }
    document.getElementById("instrac").innerHTML=instrac;
}

// function for display ChifTips
function displayChifTips(randomString){  
    var tips="";
    for(var i=0; i<randomString.chefTipes.chefTipe.length;i++){
      tips+=`<div class="chif w-100 rounded-3 p-3  mb-3" >
            <div class="d-flex gap-2 align-items-center">
            <span><i class="fa-solid fa-circle-check"></i></span>
            <p>${randomString.chefTipes.chefTipe[i]}</p>
            </div>
            </div>`
    }
    document.getElementById("tips").innerHTML=tips;
}
// function  for display Message
function displayMessage(randomString){
   var message="";
 if((Number(randomString.img.cookTime) + Number(randomString.img.prepTime))>45){

  message=`<div class="messag d-flex align-items-center gap-3 rounded-3 p-3">
               <span><i class="fa-solid fa-triangle-exclamation fa-lg"></i></span>
               <div>
               <p class="m-0">Extended Preparation Time</p>
               <span>This recipe requires more than 45 minutes to prepare. Plan accordingly!</span>
               </div>
               </div>`
 }
 document.getElementById("message").innerHTML=message;
}