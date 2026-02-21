const customerOrder = {
    customerName : "suresh",
    item: "milk packet",
    quantity: 2,
    pricePerUnit: 30
};

const totalBill = customerOrder.quantity*customerOrder.pricePerUnit;
console.log("customer: "+customerOrder.customerName);
console.log("ordered: "+customerOrder.item);
console.log("total amount: "+totalBill)