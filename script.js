const ulEl = document.querySelector('#product-list');

const url = 'https://fakestoreapi.com/products';

async function getData(url) {
    const response = await fetch(url);
    const json_data = await response.json();
    return json_data;
}

try {
    const myData = await getData(url);
    console.log(myData);
    myData.forEach(element => {
        const liEl = document.createElement('li');
        liEl.insertAdjacentHTML('beforeend', `
            <img src="${element.image}"></img>
            <h2>${element.title}</h2>
            <p>${element.description}</p>
            <p>${element.price}</p>
            <button>Add to cart</button>`);
            ulEl.appendChild(liEl);
    });
} catch (error) {
    console.log(`Ошибка ${error.message}`);
}