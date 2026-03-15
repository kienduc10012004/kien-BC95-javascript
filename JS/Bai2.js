// B1: DOM tới nút login và add event (function) login
document.getElementById("btn-login").addEventListener("click", () => {
    // B2 DOM tới các ô input và lấy giá trị
    // B2.1 DOM tới ô input username
    let username = document.getElementById("input-username")
    console.dir(username)
    // B2.2: lấy value từ input username
    let usernameValue = username.value
    
    // C2: gôm dòng 5 và 8:  let username = document.getElementById("input-username").value

    // làm tương tự cho input của password
    let passwordValue = document.getElementById("input-password").value

    // Xử lý username và password
    // Sau này sẽ xử lý thêm API để kiểm tra
    // Bây giờ sẽ giả xứ là đúng username và password và sau đó show giá trị ra thẻ p có id là result
    
    // Tạo biến để chưa code html của username, password
    let result = `
       Username: ${usernameValue}
        Password: ${passwordValue}
    ` 
    // DOM tới thẻ p có id là result

    let pResult = document.getElementById("result")
    // gán result vào thẻ p
    pResult.innerText = result
})
