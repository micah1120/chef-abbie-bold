import { IMAGES } from "./images";
import { THANKSGIVING_PLATES } from "./thanksgivingPlates";

export const FOOD_CATEGORIES = ["All", "Holidays", "Gatherings", "Events", "Catering", "Etc"];

// stand-in photo for recipe cards until each gets its own image
export const TEMP_RECIPE_IMAGE = IMAGES.charcuterieSpread;

export const FOOD_PLATES = [
  ...THANKSGIVING_PLATES,
  {
    slug: "grazing-boards",
    title: "Grazing Boards",
    caption: "Built to linger over",
    image: IMAGES.charcuterieSpread,
    categories: ["Gatherings", "Catering", "Events"],
    recipe: {
      time: "45 min",
      serves: "10 to 12",
      intro:
        "The board that starts every party. A little of everything, arranged so people keep circling back for one more bite.",
      ingredients: [
        "Aged manchego and comté",
        "Prosciutto di Parma, sliced paper-thin",
        "Fennel-cured salami",
        "Castelvetrano olives",
        "Fig jam and honeycomb",
        "Marcona almonds",
        "Sourdough crostini and seeded crackers",
        "Seasonal fruit: figs, grapes, pears",
      ],
      steps: [
        "Pull the cheeses out of the fridge 30 minutes ahead so they soften and taste like themselves.",
        "Slice the salami thin and fold it into loose ribbons rather than flat coins.",
        "Anchor the board with three cheeses, spaced apart so they never touch.",
        "Fill the gaps with meats, olives, nuts and fruit, keeping the colors moving around the board.",
        "Finish with jam and honey in small bowls, and serve everything at room temperature.",
      ],
    },
  },
];