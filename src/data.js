export const products = [
  { id: "teddy", name: "Cuddle Buddy Bear", price: 499, emoji: "🧸", category: "Soft Toys", description: "A soft friend for cozy hugs and big adventures.", tag: "Best for cuddles" },
  { id: "blocks", name: "Rainbow Building Blocks", price: 399, emoji: "🧱", category: "Building Toys", description: "Colorful blocks for building big ideas.", tag: "Learn through play" },
  { id: "car", name: "Zoomer Toy Car", price: 699, emoji: "🚙", category: "Cars & Vehicles", description: "Ready, set, race into imaginative play.", tag: "Little racer" },
  { id: "puzzle", name: "Animal Puzzle", price: 299, emoji: "🧩", category: "Puzzles & Learning", description: "A playful puzzle for curious little minds.", tag: "Brain booster" },
  { id: "train", name: "Happy Train Set", price: 899, emoji: "🚂", category: "Cars & Vehicles", description: "All aboard for a make-believe journey.", tag: "Playtime favourite" },
  { id: "art-kit", name: "Little Artist Kit", price: 549, emoji: "🎨", category: "Creative Toys", description: "Colorful supplies for creative afternoons.", tag: "Create something new" }
];

export const money = (amount) => "₹" + Number(amount || 0).toLocaleString("en-IN");
