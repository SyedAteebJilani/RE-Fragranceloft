import json
import random
import os

# Taxonomy constraints
GENDERS = ["Male", "Female", "Unisex"]
CATEGORIES = ["Signature", "Exclusif", "Prive", "Special Blends", "Own Creations"]
OCCASIONS = ["Formal", "Casual", "Gym", "Special Occasions"]
SEASONS = ["Fall", "Spring"]

# Images
MEN_IMAGES = [f"images/men_perfume_{i}.jpeg" for i in range(1, 11)]
WOMEN_IMAGES = [f"images/women_perfume_{i}.jpeg" for i in [1,2,3,4,5,6,8,9,10]]
UNISEX_IMAGES = [f"images/unisex_perfume_{i}.jpeg" for i in range(1, 11)]

# Adjectives & Nouns for names
ADJECTIVES = ["Oud", "Royal", "Midnight", "Golden", "Velvet", "Dark", "Luminous", "Mystic", "Imperial", "Noble", "Sacred", "Ethereal", "Savage", "Noir", "Blanc"]
NOUNS = ["Wood", "Musk", "Rose", "Leather", "Amber", "Citrus", "Vanilla", "Elixir", "Orchid", "Santal", "Vetiver", "Iris", "Bergamot", "Saffron", "Patchouli"]

def generate_product(idx, gender, category):
    occasion = random.choice(OCCASIONS)
    season = random.choice(SEASONS)
    
    if gender == "Male":
        image = random.choice(MEN_IMAGES)
    elif gender == "Female":
        image = random.choice(WOMEN_IMAGES)
    else:
        image = random.choice(UNISEX_IMAGES)
        
    # Unique name trick
    name = f"{random.choice(ADJECTIVES)} {random.choice(NOUNS)}"
    if idx % 5 == 0:
        name += f" {random.choice(['Intense', 'Absolu', 'Extrait'])}"
    
    price = random.randint(4500, 18500) // 100 * 100 # round to nearest 100
    price100 = price + 3000 # Just an arbitrary increase for 100ml
    
    return {
        "id": f"prod_{idx:03d}",
        "name": name,
        "subName": category,
        "price": price,
        "price50": price,
        "price100": price100,
        "image": image,
        "gender": gender,
        "category": category,
        "occasion": occasion,
        "season": season,
        "reviewsCount": random.randint(15, 300),
        "description": f"A masterful {gender.lower()} fragrance belonging to the {category} collection. Engineered for absolute sillage, it is the perfect choice for {occasion.lower()} during {season.lower()}."
    }

def main():
    products = []
    idx = 1
    for gender in GENDERS:
        for category in CATEGORIES:
            for _ in range(10):
                products.append(generate_product(idx, gender, category))
                idx += 1
    
    output_path = os.path.join(os.path.dirname(__file__), 'data', 'products.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    
    with open(output_path, 'w') as f:
        json.dump(products, f, indent=4)
        
    print(f"Successfully generated {len(products)} products at {output_path}")

if __name__ == "__main__":
    main()
