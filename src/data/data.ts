export interface Flat {
  id: number;
  image: string;
  price: number;
  city: string;
  yearBuilt: number;
  address: string;
  hasAC: boolean;
  contactName: string;
  contactEmail: string;
}

export const flats: Flat[] = [
  {
    id: 1,
    image: "/flatsimg/Vancouver1.jpg",
    price: 1400,
    city: "Vancouver",
    yearBuilt: 2010,
    address: "123 Main St",
    hasAC: true,
    contactName: "Alice Smith",
    contactEmail: "alice@example.com"
  },
  {
    id: 2,
    image: "/flatsimg/Vancouver2.jpg",
    price: 1500,
    city: "Vancouver",
    yearBuilt: 2010,
    address: "45 Broadway St",
    hasAC: true,
    contactName: "Alice Smith",
    contactEmail: "alice@example.com"
  },
  {
    id: 3,
    image: "/flatsimg/Burnaby1.jpg",
    price: 1000,
    city: "Burnaby",
    yearBuilt: 2010,
    address: "834 Kingsway Ave",
    hasAC: true,
    contactName: "Alice Smith",
    contactEmail: "alice@example.com"
  },
  {
    id: 4,
    image: "/flatsimg/Burnaby2.jpg",
    price: 1100,
    city: "Burnaby",
    yearBuilt: 2010,
    address: "4095 Hastings St",
    hasAC: true,
    contactName: "Alice Smith",
    contactEmail: "alice@example.com"
  },
  {
    id: 5,
    image: "/flatsimg/Richmond1.jpg",
    price: 1300,
    city: "Richmond",
    yearBuilt: 2010,
    address: "9431 No. 3 Rd",
    hasAC: true,
    contactName: "Alice Smith",
    contactEmail: "alice@example.com"
  },
  {
    id: 6,
    image: "/flatsimg/Richmond1.jpg",
    price: 1200,
    city: "Richmond",
    yearBuilt: 2010,
    address: "542 Lansdowne Rd",
    hasAC: true,
    contactName: "Alice Smith",
    contactEmail: "alice@example.com"
  },
  {
    id: 7,
    image: "/flatsimg/Coquitlam1.jpg",
    price: 900,
    city: "Coquitlam",
    yearBuilt: 2010,
    address: "1278 Pinetree Way",
    hasAC: true,
    contactName: "Alice Smith",
    contactEmail: "alice@example.com"
  }
];