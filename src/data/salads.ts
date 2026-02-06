export interface Ingredient {
  name: string;
  emoji: string;
}

export interface Salad {
  id: string;
  name: string;
  description: string;
  emoji: string;
  calories: number;
  prepTime: string;
  ingredients: Ingredient[];
  dressing: string;
}

export const salads: Salad[] = [
  {
    id: "1",
    name: "Caesar Salad",
    description:
      "Crisp romaine lettuce with parmesan, croutons, and a creamy Caesar dressing.",
    emoji: "\u{1F957}",
    calories: 350,
    prepTime: "10 min",
    ingredients: [
      { name: "Romaine Lettuce", emoji: "\u{1F96C}" },
      { name: "Parmesan", emoji: "\u{1F9C0}" },
      { name: "Croutons", emoji: "\u{1F35E}" },
      { name: "Lemon", emoji: "\u{1F34B}" },
    ],
    dressing: "Caesar Dressing",
  },
  {
    id: "2",
    name: "Greek Salad",
    description:
      "Fresh tomatoes, cucumbers, olives, and feta cheese with olive oil.",
    emoji: "\u{1F345}",
    calories: 280,
    prepTime: "8 min",
    ingredients: [
      { name: "Tomato", emoji: "\u{1F345}" },
      { name: "Cucumber", emoji: "\u{1F952}" },
      { name: "Olives", emoji: "\u{1FAD2}" },
      { name: "Feta Cheese", emoji: "\u{1F9C0}" },
      { name: "Red Onion", emoji: "\u{1F9C5}" },
    ],
    dressing: "Olive Oil & Oregano",
  },
  {
    id: "3",
    name: "Cobb Salad",
    description:
      "Hearty salad with chicken, bacon, avocado, eggs, and blue cheese.",
    emoji: "\u{1F95A}",
    calories: 520,
    prepTime: "15 min",
    ingredients: [
      { name: "Chicken", emoji: "\u{1F357}" },
      { name: "Bacon", emoji: "\u{1F953}" },
      { name: "Avocado", emoji: "\u{1F951}" },
      { name: "Hard-Boiled Egg", emoji: "\u{1F95A}" },
      { name: "Blue Cheese", emoji: "\u{1F9C0}" },
      { name: "Tomato", emoji: "\u{1F345}" },
    ],
    dressing: "Ranch Dressing",
  },
  {
    id: "4",
    name: "Caprese Salad",
    description:
      "Classic Italian salad of fresh mozzarella, tomatoes, and basil.",
    emoji: "\u{1F1EE}\u{1F1F9}",
    calories: 300,
    prepTime: "5 min",
    ingredients: [
      { name: "Mozzarella", emoji: "\u{1F9C0}" },
      { name: "Tomato", emoji: "\u{1F345}" },
      { name: "Fresh Basil", emoji: "\u{1F33F}" },
    ],
    dressing: "Balsamic Glaze",
  },
  {
    id: "5",
    name: "Waldorf Salad",
    description:
      "Crunchy mix of apples, celery, walnuts, and grapes in a creamy dressing.",
    emoji: "\u{1F34F}",
    calories: 380,
    prepTime: "12 min",
    ingredients: [
      { name: "Apple", emoji: "\u{1F34F}" },
      { name: "Celery", emoji: "\u{1F96C}" },
      { name: "Walnuts", emoji: "\u{1F330}" },
      { name: "Grapes", emoji: "\u{1F347}" },
    ],
    dressing: "Mayonnaise & Yogurt",
  },
  {
    id: "6",
    name: "Asian Sesame Salad",
    description:
      "Edamame, mandarin, carrots, and crispy wontons with sesame dressing.",
    emoji: "\u{1F955}",
    calories: 340,
    prepTime: "10 min",
    ingredients: [
      { name: "Edamame", emoji: "\u{1FAD8}" },
      { name: "Mandarin", emoji: "\u{1F34A}" },
      { name: "Carrots", emoji: "\u{1F955}" },
      { name: "Crispy Wontons", emoji: "\u{1F95F}" },
      { name: "Cabbage", emoji: "\u{1F96C}" },
    ],
    dressing: "Sesame Ginger Dressing",
  },
  {
    id: "7",
    name: "Nicoise Salad",
    description:
      "French classic with tuna, green beans, potatoes, and olives.",
    emoji: "\u{1F41F}",
    calories: 430,
    prepTime: "20 min",
    ingredients: [
      { name: "Tuna", emoji: "\u{1F41F}" },
      { name: "Green Beans", emoji: "\u{1FAD8}" },
      { name: "Potato", emoji: "\u{1F954}" },
      { name: "Olives", emoji: "\u{1FAD2}" },
      { name: "Hard-Boiled Egg", emoji: "\u{1F95A}" },
    ],
    dressing: "Dijon Vinaigrette",
  },
  {
    id: "8",
    name: "Kale Power Salad",
    description:
      "Nutrient-packed kale with quinoa, cranberries, and sunflower seeds.",
    emoji: "\u{1F96C}",
    calories: 290,
    prepTime: "10 min",
    ingredients: [
      { name: "Kale", emoji: "\u{1F96C}" },
      { name: "Quinoa", emoji: "\u{1F35A}" },
      { name: "Cranberries", emoji: "\u{1FAD0}" },
      { name: "Sunflower Seeds", emoji: "\u{1F33B}" },
    ],
    dressing: "Lemon Tahini",
  },
];
