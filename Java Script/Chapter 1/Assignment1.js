
const product_details = {

    Name : "Parker pen",
    Color : "Black",
    Rating:4.0,
    Price:470,
    offer: "5%",
    deal : "Deal of the decade"
};



console.log(product_details[deal]);


const deal_Data = product_details[deal];
if(deal_Data == "Deal of the decade") {
    console.log(true);
}
else {
    console.log(false);
}