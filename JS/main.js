// Bài 1: getElementById + innerText
// Đối tượng để tương tác với HTML ==> document
let btn = document.getElementById("btn-result")
console.log("btn: ", btn)
console.dir(btn)


// ES5
document.getElementById("btn-result").addEventListener("click", function(){
    // show dữ liệu lên thẻ p
    // B1: truy cập đến thẻ p trên html
    let text = document.getElementById("text-result")
    // B2: gán giá trị vào trong thẻ p đó 
    text.innerText = "Nội dung sau khi click"
})

// ES5:
function add(a, b) {
    return a + b;
}


// ES6: arrow function 

const add1 = (a, b) => {
    // logic code
    return a + b
}

// TH1 khi chỉ có 1 dòng code thì sẽ lượt bớt ngoặc nhọn và  return
// TH2 nếu chỉ có 1 tham số sẽ được lượt bớt dấu ngoặc tròn
// TH3 template string
let result = `function ES5: ${add(4, 3)}`

const binhphuong = a => a * a 

const add2 = (a, b) => a + b

console.log("function ES5: ", add(4, 3))
console.log("function ES6-1: ", add1(4, 3))
console.log("function ES6-2: ", add2(4, 3))
console.log("function có 1 tham số và 1 dòng code", binhphuong(3))
console.log(result)
