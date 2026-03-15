// B1: DOM tới nút login và add event (function) login
document.getElementById("btn-tinh").addEventListener("click", () => {
    // B2 DOM tới các ô input và lấy giá trị
    // B2.1 DOM tới ô input username
    let chieudai = document.getElementById("input-dai").value

    // B2.2: lấy value từ input username

    
    // C2: gôm dòng 5 và 8:  let username = document.getElementById("input-username").value

    // làm tương tự cho input của password
    let chieurong = document.getElementById("input-rong").value

    let chuvi = (Number(chieudai) + Number(chieurong)) * 2
    let dientich = chieudai * chieurong

    // Xử lý username và password
    // Sau này sẽ xử lý thêm API để kiểm tra
    // Bây giờ sẽ giả xứ là đúng username và password và sau đó show giá trị ra thẻ p có id là result
    
    // Tạo biến để chưa code html của username, password
    let result1 = `
        chieu dai: ${chieudai}
        chieu rong: ${chieurong}
        chu vi: ${chuvi}
        dien tich: ${dientich}
    ` 
    // DOM tới thẻ p có id là result

    let pResult1= document.getElementById("result1")
    // gán result vào thẻ p
    pResult1.innerText = result1
})


// ----------------
document.getElementById("btn-cong").addEventListener("click", () => {
    let so = document.getElementById("input-so").value
    let nguyen =  Math.floor(Number(so) / 10)
    let du = Number(so) % 10
    let tong = du + nguyen
    let result2 = `
        Tổng 2 chữ số của số là: ${tong}
    `

    let pResult2 = document.getElementById("result2")
    pResult2.innerText = result2

})