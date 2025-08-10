import { type User, type InsertUser, type MenuItem, type InsertMenuItem } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getMenuItems(): Promise<MenuItem[]>;
  getMenuItemsByCategory(category: string): Promise<MenuItem[]>;
  createMenuItem(item: InsertMenuItem): Promise<MenuItem>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private menuItems: Map<string, MenuItem>;

  constructor() {
    this.users = new Map();
    this.menuItems = new Map();
    this.initializeMenuItems();
  }

  private initializeMenuItems() {
    const items: InsertMenuItem[] = [
      // Tequila
      { name: "1800 1L", category: "tequila", price: "$65.00" },
      { name: "Casamigos 1.75L", category: "tequila", price: "$200.00" },
      { name: "Jos Cuervo", category: "tequila", price: "$40.00" },
      { name: "Olmeca", category: "tequila", price: "$40.00" },
      { name: "Patron", category: "tequila", price: "$105.00" },
      { name: "Patron 1.75L", category: "tequila", price: "$200.00" },
      
      // Vodka
      { name: "Absolute Vodka", category: "vodka", price: "$35.00" },
      { name: "Breezer", category: "vodka", price: "$2.00" },
      { name: "Ciroc", category: "vodka", price: "$40.00" },
      { name: "Grey Goose", category: "vodka", price: "$80.00" },
      { name: "Hams", category: "vodka", price: "$25.00" },
      { name: "New Amsterdam", category: "vodka", price: "$30.00" },
      { name: "Skyy Vodka", category: "vodka", price: "$30.00" },
      { name: "Smirnoff 750ml", category: "vodka", price: "$35.00" },
      
      // Shots
      { name: "1800 Shot", category: "shots", price: "$8.00" },
      { name: "Absolute Vodka Shot", category: "shots", price: "$3.00" },
      { name: "Bacardi Shot", category: "shots", price: "$3.00" },
      { name: "Bacardi Superior Shot", category: "shots", price: "$3.00" },
      { name: "Campari Shot", category: "shots", price: "$4.00" },
      { name: "Cane Juice Shot", category: "shots", price: "$1.00" },
      { name: "Captain Morgan Shot", category: "shots", price: "$4.00" },
      { name: "Casamigo Shot", category: "shots", price: "$12.00" },
      { name: "Ciroc Shot", category: "shots", price: "$5.00" },
      { name: "Courvoisier Shot", category: "shots", price: "$8.00" },
      { name: "Dewar's Shot", category: "shots", price: "$4.00" },
      { name: "Double Black", category: "shots", price: "$9.00" },
      { name: "Fireball Shot", category: "shots", price: "$4.00" },
      { name: "Gordon Shot", category: "shots", price: "$3.00" },
      { name: "Hams Vodka Shot", category: "shots", price: "$2.00" },
      { name: "Hennessy Shot", category: "shots", price: "$7.00" },
      { name: "Jack Daniel Shot", category: "shots", price: "$5.00" },
      { name: "Jack Honey Shot", category: "shots", price: "$5.00" },
      { name: "Jameson Shot", category: "shots", price: "$5.00" },
      { name: "Jelly Shot", category: "shots", price: "$2.00" },
      { name: "Jim Beam Shot", category: "shots", price: "$4.00" },
      { name: "Patron Shot", category: "shots", price: "$10.00" },
      { name: "Red & Black Label Shot", category: "shots", price: "$6.00" },
      { name: "Remy Martin Shot", category: "shots", price: "$10.00" },
      { name: "Sky Vodka Shot", category: "shots", price: "$3.00" },
      { name: "St John Rum Shot", category: "shots", price: "$2.00" },
      
      // Rum
      { name: "Baileys", category: "rum", price: "$35.00" },
      { name: "Bacardi Gold", category: "rum", price: "$35.00" },
      { name: "Bacardi Superior", category: "rum", price: "$35.00" },
      { name: "Campari", category: "rum", price: "$50.00" },
      { name: "Captain Morgan", category: "rum", price: "$45.00" },
      { name: "Captain Morgan Dark Rum", category: "rum", price: "$50.00" },
      { name: "Fireball 750ml", category: "rum", price: "$40.00" },
      { name: "Fruit Punch", category: "rum", price: "$2.50" },
      { name: "Hennessy 1.75L", category: "rum", price: "$160.00" },
      { name: "Jack Daniel's Honey", category: "rum", price: "$50.00" },
      { name: "Malibu", category: "rum", price: "$35.00" },
      
      // Whiskey
      { name: "Black Label", category: "whiskey", price: "$75.00" },
      { name: "Dewar's", category: "whiskey", price: "$50.00" },
      { name: "Double Black", category: "whiskey", price: "$85.00" },
      { name: "Fireball 750ml", category: "whiskey", price: "$40.00" },
      { name: "Jack Daniel's", category: "whiskey", price: "$45.00" },
      { name: "Jameson", category: "whiskey", price: "$50.00" },
      { name: "Jim Beam", category: "whiskey", price: "$40.00" },
      { name: "Red Label", category: "whiskey", price: "$55.00" },
      
      // Gin
      { name: "Best Gin", category: "gin", price: "$2.50" },
      { name: "Gordon's", category: "gin", price: "$35.00" },
      
      // Cognac
      { name: "Hennessy 750ml", category: "cognac", price: "$75.00" },
      { name: "Remy Martin V.S.O.P", category: "cognac", price: "$110.00" },
      
      // Champagne
      { name: "JP. Chenet Pinot Noir", category: "champagne", price: "$30.00" },
      { name: "JP. Chenet XO", category: "champagne", price: "$30.00" },
      { name: "Korbel Brut", category: "champagne", price: "$40.00" },
      { name: "Tott's", category: "champagne", price: "$35.00" },
      { name: "Verdi Spumante", category: "champagne", price: "$30.00" },
      
      // Wine
      { name: "Aromo Cabinet", category: "wine", price: "$10.00" },
      { name: "Barefoot Moscato", category: "wine", price: "$15.00" },
      { name: "Barefoot Pinto Grigio", category: "wine", price: "$15.00" },
      { name: "Dornfelder", category: "wine", price: "$20.00" },
      { name: "Frontera Merlot", category: "wine", price: "$10.00" },
      { name: "Frontier Cabernet", category: "wine", price: "$10.00" },
      { name: "JP Chenet Ice", category: "wine", price: "$25.00" },
      { name: "JP. Chenet Rose", category: "wine", price: "$25.00" },
      { name: "Sparkling Cider", category: "wine", price: "$15.00" },
      { name: "Santa Marina Pinto Grigio", category: "wine", price: "$15.00" },
      { name: "Simone Cabernet", category: "wine", price: "$15.00" },
      { name: "Simonetti Pinto", category: "wine", price: "$15.00" },
      { name: "Stella Rosa Sweet", category: "wine", price: "$15.00" },
      { name: "Sutter Home Moscato", category: "wine", price: "$15.00" },
      { name: "Sutter Home Pink Moscato", category: "wine", price: "$15.00" },
      { name: "Sutter Home Pinto Grigio", category: "wine", price: "$15.00" },
      { name: "Taylor Port 1.5L", category: "wine", price: "$30.00" },
      { name: "Taylor Port 750ml", category: "wine", price: "$15.00" },
      { name: "Three Thieve Pinto Grigio", category: "wine", price: "$15.00" },
      { name: "Verdi Spumante", category: "wine", price: "$20.00" },
      
      // Beer
      { name: "Faxe 10%", category: "beer", price: "$2.50" },
      { name: "Heineken", category: "beer", price: "$2.00" },
      { name: "Large Beer", category: "beer", price: "$4.00" },
      { name: "Malta", category: "beer", price: "$1.30" },
      { name: "Medium Beer", category: "beer", price: "$2.00" },
      { name: "Origin", category: "beer", price: "$2.00" },
      { name: "Savanna", category: "beer", price: "$2.00" },
      { name: "Small Beer", category: "beer", price: "$1.50" },
      { name: "Stout", category: "beer", price: "$2.00" },
      { name: "Tsingtao", category: "beer", price: "$2.50" },
      { name: "Vody", category: "beer", price: "$1.75" },
      { name: "Guinness Stout", category: "beer", price: "Variable" },
      
      // Other categories
      { name: "Crate of Stout", category: "wholesale", price: "$35.00" },
      { name: "L/Beer Crate", category: "wholesale", price: "$22.00" },
      { name: "M/Beer Crate", category: "wholesale", price: "$30.00" },
      { name: "Malta Crate", category: "wholesale", price: "$21.00" },
      { name: "S/Beer Crate", category: "wholesale", price: "$25.00" },
      { name: "Sack of Water", category: "wholesale", price: "$17.00" },
      { name: "Water", category: "beverages", price: "$0.50" },
      { name: "Coke", category: "beverages", price: "$1.00" },
      { name: "Sprite", category: "beverages", price: "$1.50" },
      { name: "Kala and Fish or Chicken", category: "food", price: "$5.00" },
      { name: "Soup", category: "food", price: "$5.00" },
    ];

    items.forEach(item => {
      const id = randomUUID();
      const menuItem: MenuItem = { ...item, id };
      this.menuItems.set(id, menuItem);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getMenuItems(): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values());
  }

  async getMenuItemsByCategory(category: string): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values()).filter(
      item => item.category === category
    );
  }

  async createMenuItem(insertItem: InsertMenuItem): Promise<MenuItem> {
    const id = randomUUID();
    const item: MenuItem = { ...insertItem, id };
    this.menuItems.set(id, item);
    return item;
  }
}

export const storage = new MemStorage();
