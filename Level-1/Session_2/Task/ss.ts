
//=====Task 0=====
/*function calculateOrderTotal(items, discount){
    let total = 0;
    for(let i = 0; i < items.length; i++) {
        total += items[i].price * items[i].quantity
    }
    return total - discount
}

const order = {
    customer: "ayah",
    items : [{price: "250 EGP", quantity: 2 },
             { price: "100 EGP", quantity: 1 }
            ]
        }
console.log(calculateOrderTotal(order.items, "50"))
console.log(order.shippingAddress.city) */

//=========Task 1 ============
/*function calculateOrderTotall(items: {price: number, quantity: number, discount: number} [] , discount : number): number{
    let total = 0;
    for(let i = 0; i < items.length; i++) {
        total += items[i].price * items[i].quantity
    }
    return total - discount
}
*/

/*const order = {
    customer: "ayah",
    items : [{price: "250 EGP", quantity: 2 },
             { price: "100 EGP", quantity: 1 }
            ]
        } */
//console.log(calculateOrderTotal(order.items, "50"))
//console.log(order.shippingAddress.city)

//============Task 2=============

/*
type orderStatus = 'pending'|'shipped'|'delivered'|'cancelled'
function CanCancelOrder(status: orderStatus): boolean{
    if(status === 'pending' || status === "shipped") return true;
    else return false;
}
console.log(CanCancelOrder('pending'));
console.log(CanCancelOrder('delivered'));
//console.log(canCancelOrder('refunded'))

//========== Task 3============
type WarehouseBinn = [number, number];
const x: WarehouseBinn = [4, 12];
console.log(x);
//const x1: WarehouseBinn = [3, "a"];

//==========Task 4==========
//a)
interface Product {
    id: string, 
    name: string, 
    price: number, 
    costPrice: number
}
interface OrderItem {
    product: Product, 
    quantity: number
}
interface Order {
    id: string, 
    customer: string, 
    items: OrderItem[], 
    status: OrderStatus
    shippedAt?: string,
    readonly createdAt: string,
}

//b)
const p: Product = {
    id: '0011',
    name: 'sunscreen',
    price: 300,
    costPrice: 500,
};
const PendingOrder: Order = {
    id: '0011',
    customer: 'ayah',
    items: [{product: p, quantity: 3}],
    status: 'pending',
    //shippedAt: 'nase city',
    createdAt: new Date().toISOString(),
}

//c)
PendingOrder.status = 'shipped'
PendingOrder.shippedAt = new Date().toISOString();
console.log(PendingOrder);
//pendingOrder.status = "refunded"
 
//d)
//PendingOrder.createdAt = "2020-01-01";

//e)
function CalculateOrderTotal(items: OrderItem[], discount: number = 0): number {
   let total = 0;

    for (let i = 0; i < items.length; i++) {
        total += items[i].product.price * items[i].quantity;
    }

    return total - discount;
}
console.log( CalculateOrderTotal(PendingOrder.items))

//---------Task 5==========
//1.
function findById(id: number|string = 4): Product| undefined {
    if(typeof(findById) === 'number') id = String(id);
    if(p.id === id) return p;
    
    return undefined;
} 
console.log(findById("0011"))
console.log(findById(`0011`))

//========Tak 6===========
function GetFirst<T>(items:T[]): T | undefined {
    return items[0];
}

console.log(GetFirst(PendingOrder.items))
console.log(GetFirst(['ayah', 'ahmed']))
console.log(GetFirst([]))

//2.*/