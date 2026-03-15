// const kiemtrachanle = () => {
//     let number = 10
//     if(number % 2 === 0) {
//         console.log(`số ${number} là số chẵn`)
//     } else {
//         console.log(`số ${number} là số lẻ`)
//     }
// }

// console.log(kiemtrachanle())

const tienTaxi = (a) => {
    let tongTien;
    if(a <= 1)
        tongTien = 15000;
    else if(a >= 2 && a <= 5) {
            tongTien = 15000 + (a - 1) * 12000;
    }
    else if(a > 5 && a < 30) {
            tongTien = 15000 + 4 * 12000 + (a - 5) * 11000;
    }
    else {
        tongTien = (15000 + 4 * 12000 + (a - 5) * 11000) * 0.9;
    }

    return tongTien;
}

console.log(tienTaxi(35))


const ngayTrongTuan = (a) => {
    switch(a) {
        case 2: console.log("thứ 2"); break;
        case 3: console.log("thứ 3"); break;
        case 4: console.log("thứ 4"); break;
        case 5: console.log("thứ 5"); break;
        case 6: console.log("thứ 6"); break;
        case 7: console.log("thứ 7"); break;
        case 8: console.log("chủ nhật"); break;
        default: console.log("không hợp lệ(1 - 8)"); break;

    }
}

console.log(ngayTrongTuan(2));

