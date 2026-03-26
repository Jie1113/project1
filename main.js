// console.log("恭喜！JavaScript 檔案已成功連線。");
// console.log("目前的日期是：" + new Date().toLocaleDateString());

const heightInput = document.getElementById('height');
const weightInput = document.getElementById('weight');
const button = document.querySelector('button');
const resultDisplay = document.getElementById('result');

button.addEventListener('click', function(){
    const height = parseFloat(heightInput.value) / 100;
    const weight = parseFloat(weightInput.value);

    if(isNaN(height)|| isNaN(weight) || height <= 0 || weight <= 0){
        resultDisplay.textContent = "輸入錯誤";
        return;
    }

    const bmi = weight / (height * height);

    resultDisplay.textContent = `您的 BMI 是：${bmi.toFixed(2)}`;
});

const products=[
    {name:'筆記本', price:100, category:'文具',onSale:true},
    { name: '鋼筆', price: 500, category: '文具', onSale: false },
    { name: '咖啡機', price: 2000, category: '家電', onSale: true },
    { name: '耳機', price: 1500, category: '電子', onSale: true },
    { name: '保溫瓶', price: 800, category: '生活', onSale: false },
    { name: '滑鼠', price: 1200, category: '電子', onSale: true }
];

const BUDGET = 1600;

const output = products.filter(item => {return item.price <= BUDGET && item.onSale === true});
const outputfoeEach = output.forEach(item => {console.log(`名稱: ${item.name}, 價格:${item.price}`)});
const discount = products.map(item =>{return item.price*0.9});
console.log(discount);

const btn = document.querySelector('#theme-btn');
const body = document.body;

btn.addEventListener('click', function(){
    body.classList.toggle('dark-mode');

    if(body.classList.contains('dark-mode')){
        btn.textContent='切換淺色';
    }else{
        btn.textContent='切換深色'
    }
});
