/*
 * Part 0 - The Buggy JavaScript
 *const items = [
    {
        price: 250,
        quantity: 2,
    },
    {
        price: 100,
        qunantity: 1,
    }
]
const order = {
    custemor: "ayah",
    items: items,
}
function calculateOrderTotal(items, discount) {
    let total = 0;
    for(let i = 0; i <items.length; i++) total += items[i].price * items[i].quantity;
    return total - discount; 
}
console.log(calculateOrderTotal(order.items, "50"));
console.log(order.shippingAddress.city);
 * 

 */

// ============================================================
// Part 1 - Add Types
// ============================================================

const items: { price: number; quantity: number }[] = [
    { price: 250, quantity: 2 },
    { price: 100, quantity: 1 }
];

const order = {
    customer: "ayah",
    items: items
};

/*function calculateOrderTotal(
    items: { price: number; quantity: number }[],
    discount: number): number {
    let total =0;

    for (let i = 0; i < items.length; i++) total += items[i].price * items[i].quantity;
    return total - discount;
}*/
//console.log(calculateOrderTotal(order.items, "50"));
//console.log(order.shippingAddress.city);

// ============================================================
// Part 2 - Order Status
// ============================================================

type OrderStatus = "pending" | "shipped" | "delivered" | "cancelled";

function canCancelOrder(status: OrderStatus): boolean {
    if (status === "pending" || status === "shipped") return true;
    
    return false;
}

console.log(canCancelOrder("pending"));
console.log(canCancelOrder("delivered"));
//console.log(canCancelOrder("refunded"));


// ============================================================
// Part 3 - Warehouse Bins
// ============================================================


// Part 3 - Warehouse Bins

type WarehouseBin = [number, number];

const bin: WarehouseBin = [4, 12];

console.log(bin);
//const wrongBin: WarehouseBin = [12, "A"];


// ============================================================
// Part 4 - Products and Orders
// ============================================================


// a) Interfaces 

interface Product {
    id: string;
    name: string;
    price: number;
    costPrice: number;
}

interface OrderItem {
    product: Product;
    quantity: number;
}

interface Order {
    id: string;
    customer: string;
    items: OrderItem[];
    status: OrderStatus;
    shippedAt?: string;
    readonly createdAt: string;
}

// b) Create some data //
const product: Product = {
    id: "101",
    name: "Laptop",
    price: 250,
    costPrice: 180
};

const pendingOrder: Order = {
    id: "1",
    customer: "Layla",
    items: [
        { product: product, quantity: 2 }
    ],
    status: "pending",
    createdAt: new Date().toISOString()
};

// c) Ship it //
pendingOrder.status = "shipped";
pendingOrder.shippedAt = new Date().toISOString();

console.log(pendingOrder);
//pendingOrder.status = "refunded";

// d) Test `readonly` //
//pendingOrder.createdAt = "2020-01-01";

// e) Update the total function //
function calculateOrderTotal(
    items: OrderItem[],
    discount: number = 0
): number {
    let total = 0;

    for (let i = 0; i < items.length; i++) {
        total += items[i].product.price * items[i].quantity;
    }

    return total - discount;
}

console.log(calculateOrderTotal(pendingOrder.items));


// ============================================================
// Part 5 - Type Narrowing
// ============================================================

function findProductById(id: string | number): Product | undefined {
  let searchId: string;

  if (typeof id === "number") searchId = String(id);
  else searchId = id;

  if (searchId === product.id) return product;
  

  return undefined;
}

const result1 = findProductById("101");
const result2 = findProductById(101);

console.log(result1);
console.log(result2);


// ============================================================
// Part 6 - Generics
// ============================================================
function getFirst<T>(items: T[]): T | undefined {
  return items[0];
}

console.log(getFirst(pendingOrder.items));

const names: string[] = ["Layla", "Sara", "Mona"];

console.log(getFirst(names));

const emptyArray: number[] = [];

console.log(getFirst(emptyArray));

interface ApiResponse<T> {
  data: T;
  message: string;
}

const orderResponse: ApiResponse<Order> = {
  data: pendingOrder,
  message: "Order found"
};

const productResponse: ApiResponse<Product> = {
  data: product,
  message: "Product found"
};

console.log(orderResponse);
console.log(productResponse);
//orderResponse.data= "hello";

// ============================================================
// Part 7 - Utility Types
// ============================================================

type NewProduct = Omit<Product, "id">;
type ProductPreview = Pick<Product, "id" | "name">;
type ProductUpdate = Partial<Omit<Product, "id">>;
type PublicProduct = Omit<Product, "costPrice">;

const newProduct: NewProduct = {
  name: "Phone",
  price: 500,
  costPrice: 350
};

const productPreview: ProductPreview = {
  id: "101",
  name: "Laptop"
};

const productUpdate: ProductUpdate = {
  price: 300
};

const publicProduct: PublicProduct = {
  id: "101",
  name: "Laptop",
  price: 250
};

console.log(newProduct);
console.log(productPreview);
console.log(productUpdate);
console.log(publicProduct);

function createProduct(input: NewProduct): Product {
  return {id: "102",...input};
}

const createdProduct = createProduct(newProduct);
console.log(createdProduct);

function updateProduct(product: Product, changes: ProductUpdate): Product {
  return {...product,...changes};
}

const updatedProduct = updateProduct(product, productUpdate);

console.log(product);
console.log(updatedProduct);

function toPublicProduct(product: Product): PublicProduct {
  const { costPrice, ...publicData } = product;
  return publicData;
}

const publicData = toPublicProduct(product);

console.log(publicData);

//console.log(publicData.costPrice);

