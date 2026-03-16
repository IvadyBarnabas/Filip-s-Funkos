function openProduct(title,img,price,stock,desc){

    document.getElementById("productModal").style.display="flex";

    document.getElementById("modalTitle").innerText=title;
    document.getElementById("modalImg").src=img;
    document.getElementById("modalPrice").innerText=price;
    document.getElementById("modalStock").innerText=stock;
    document.getElementById("modalDesc").innerText=desc;
}

function closeProduct(){
    document.getElementById("productModal").style.display="none";
}